import { fromFileUrl, resolve } from "@std/path";
import * as sass from "npm:sass";
import { ReqHandler } from "jsr:@funxdata/toolkit@^0.2.23/handler";
import { Watch_Files } from "jsr:@funxdata/toolkit@^0.2.23/watch";
import { compileScssWithDeps, type CompiledScss } from "./tools/sass.ts";

/**
 * 开发服务器：在 toolkit 的 view 之上加一层 SCSS 实时编译。
 *
 * - 请求 `/styles/**.scss`：按组件/入口规则现场编译成 CSS
 * - 请求 `/assets/funxui.css` 等入口产物：映射回 `styles/*.scss` 实时编译
 * - 其余请求（.ts 实时编译、静态文件、/live 热刷新）交给 toolkit 的 ReqHandler
 *
 * 缓存按「入口 + 依赖文件」维护：编译时记录 Sass 实际加载过的文件，
 * 文件变化时只失效依赖它的入口，避免改一处样式就全量重编译。
 */

const ROOT = resolve(".");
const SILENCE = ["color-functions", "global-builtin", "slash-div"] as const;
const LOG = Deno.env.get("DEV_CSS_LOG") === "1";

/** assets 下的入口产物与 styles 下的 SCSS 源入口一一对应。 */
const ENTRY_MAP: Record<string, string> = {
  "/assets/funxui.css": "styles/funxui.scss",
  "/assets/funxchat.css": "styles/funxchat.scss",
  "/assets/funxdocs.css": "styles/funxdocs.scss",
};

/** 组件样式需要先注入变量与 mixins，入口样式自行 import。 */
const isComponent = (file: string): boolean =>
  /^styles\/(element|components)\//.test(file) ||
  /^styles\/base\/(layout|animation)-/.test(file);

const fileDeps = (urls: URL[]): string[] =>
  urls.filter((url) => url.protocol === "file:").map((url) => fromFileUrl(url));

const compileComponent = (file: string): CompiledScss => {
  const abs = resolve(ROOT, file);
  // 组件文件自身已有 @use 依赖，这里用虚拟入口 @use 它，避免 @import 自引用
  const result = sass.compileString(`@use "theme" as *;\n@use "${file}" as *;\n`, {
    loadPaths: [".", "styles/base"],
    style: "expanded",
    silenceDeprecations: [...SILENCE],
  });
  return {
    css: result.css,
    deps: [abs, ...fileDeps(result.loadedUrls)],
  };
};

interface CacheEntry {
  css: string;
  deps: string[];
}

/** 入口（绝对路径，规范化）→ 编译结果。 */
const cache = new Map<string, CacheEntry>();
/** 依赖文件 → 依赖它的入口集合，用于精确失效。 */
const dependents = new Map<string, Set<string>>();

const keyOf = (path: string): string => {
  const abs = resolve(path);
  return Deno.build.os === "windows"
    ? abs.replace(/\\/g, "/").toLowerCase()
    : abs;
};

const remember = (entry: string, value: CacheEntry): void => {
  const entryKey = keyOf(entry);
  const old = cache.get(entryKey);
  if (old) {
    for (const dep of old.deps) dependents.get(keyOf(dep))?.delete(entryKey);
  }
  cache.set(entryKey, value);
  for (const dep of value.deps) {
    const depKey = keyOf(dep);
    let entries = dependents.get(depKey);
    if (!entries) {
      entries = new Set();
      dependents.set(depKey, entries);
    }
    entries.add(entryKey);
  }
};

/** 只失效依赖这些文件的入口（模仿 toolkit watch 的按文件失效）。 */
const invalidate = (paths: string[]): void => {
  const affected = new Set<string>();
  for (const path of paths) {
    const depKey = keyOf(path);
    const entries = dependents.get(depKey);
    if (!entries) continue;
    for (const entryKey of entries) {
      const entry = cache.get(entryKey);
      if (entry) {
        for (const dep of entry.deps) dependents.get(keyOf(dep))?.delete(entryKey);
        cache.delete(entryKey);
      }
      affected.add(entryKey);
    }
    dependents.delete(depKey);
  }
  if (affected.size > 0) {
    console.log(`[dev] 失效 ${affected.size} 个样式缓存`);
  }
};

const compileCached = (file: string): string => {
  const abs = resolve(ROOT, file);
  const hit = cache.get(keyOf(abs));
  if (hit) return hit.css;

  const started = performance.now();
  const compiled = isComponent(file) ? compileComponent(file) : compileScssWithDeps(file);
  remember(abs, { css: compiled.css, deps: compiled.deps });

  const ms = performance.now() - started;
  if (LOG || ms > 50) {
    console.log(`[dev] compile ${file} ${ms.toFixed(1)}ms (deps ${compiled.deps.length})`);
  }
  return compiled.css;
};

/** 把请求路径映射到 styles 下的 SCSS 源文件；不匹配返回 null。 */
const scssTarget = (pathname: string): string | null => {
  const entry = ENTRY_MAP[pathname];
  if (entry) return entry;

  if (!pathname.endsWith(".scss")) return null;
  const file = pathname.replace(/^\/+/, "");
  if (!file.startsWith("styles/")) return null;
  return file;
};

const cssResponse = (css: string, status = 200): Response =>
  new Response(css, {
    status,
    headers: {
      "Content-Type": "text/css; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

/** 开发入口：返回 view.html（引用 styles/*.scss），并注入 LiveReload。 */
const serveViewHtml = async (): Promise<Response> => {
  try {
    let html = await Deno.readTextFile(resolve(ROOT, "view.html"));
    const reloadScript = `
<script defer>
(() => {
  const proto = location.protocol === "https:" ? "wss:" : "ws:";
  const ws = new WebSocket(proto + "//" + location.host + "/live");
  ws.onmessage = (e) => { if (e.data === "reload") location.reload(); };
})();
</script>
</body>`;
  html = html.replace("</body>", reloadScript);
    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch (err) {
    console.error("[dev] view.html:", err);
    return new Response("view.html not found", { status: 500 });
  }
};

const clients = new Set<WebSocket>();
const base = ReqHandler(clients);
// toolkit 的 watcher 只负责它内部的 TS/CSS 缓存失效，不直接向浏览器广播；
// 页面刷新由下面的白名单 watcher 控制，避免无关文件（issues、assets 等）也触发刷新。
const watch = Watch_Files(new Set(), (paths) => invalidate(paths));

/** 只有这些路径的改动才会触发浏览器刷新。 */
const WATCH_PATHS = ["styles", "src", "docs", "index.html", "view.html", "developer.html"];
const reloadWatcher = Deno.watchFs(WATCH_PATHS);
const RELOAD_DEBOUNCE_MS = 100;

(() => {
  const pending = new Set<string>();
  let timer: number | null = null;

  const flush = (): void => {
    timer = null;
    if (pending.size === 0) return;
    const paths = [...pending];
    pending.clear();
    console.log(`[dev] reload ${paths.length} file(s)`);
    for (const client of clients) {
      if (client.readyState === WebSocket.OPEN) {
        try {
          client.send("reload");
        } catch {
          clients.delete(client);
        }
      }
    }
  };

  (async (): Promise<void> => {
    for await (const event of reloadWatcher) {
      if (!["modify", "create", "remove"].includes(event.kind)) continue;
      for (const path of event.paths) pending.add(path);
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(flush, RELOAD_DEBOUNCE_MS);
    }
  })();
})();

const handler = (req: Request): Promise<Response> => {
  const url = new URL(req.url);
  const pathname = decodeURIComponent(url.pathname);

  // 开发页面用 view.html（引用 SCSS）；index.html 保留给线上发布产物
  if (pathname === "/" || pathname === "/index.html" || pathname === "/view.html") {
    return serveViewHtml();
  }

  const target = scssTarget(pathname);

  if (target) {
    try {
      return Promise.resolve(cssResponse(compileCached(target)));
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[dev] SCSS 编译失败 ${target}: ${message}`);
      return Promise.resolve(cssResponse(`/* SCSS 编译失败: ${message} */`, 500));
    }
  }

  return base(req);
};

const flagValue = (flag: string): string | undefined => {
  const index = Deno.args.indexOf(flag);
  if (index >= 0) return Deno.args[index + 1];
  const inline = Deno.args.find((arg) => arg.startsWith(`${flag}=`));
  return inline?.slice(flag.length + 1);
};

const port = Number(Deno.env.get("PORT") ?? flagValue("--port") ?? 8864);
const host = Deno.env.get("HOST") ?? flagValue("--host") ?? "0.0.0.0";
const openPath = flagValue("--open-path") ?? "/";
const shouldOpen = !Deno.args.includes("--no-open") && Deno.env.get("NO_OPEN") !== "1";

let server: Deno.HttpServer;
try {
  server = Deno.serve({ hostname: host, port, onListen: () => {} }, handler);
} catch (err) {
  if (err instanceof Deno.errors.AddrInUse) {
    console.error(`端口 ${port} 已被占用，请用 --port 指定其他端口（或设置 PORT）。`);
    Deno.exit(1);
  }
  throw err;
}

const displayHosts = host === "0.0.0.0" || host === "::" || host === ""
  ? ["127.0.0.1", ...localIPs()]
  : [host];

console.log(`[dev] 监听 ${host}:${port}`);
for (const item of displayHosts) {
  const shown = item.includes(":") ? `[${item}]` : item;
  console.log(`  http://${shown}:${port}`);
}
console.log("[dev] styles/**/*.scss 按需编译，修改后自动刷新");

if (shouldOpen) {
  openBrowser(`http://${displayHosts[0]}:${port}${openPath}`);
}

/** 显式保留引用，避免将来被误判为未使用。 */
void server;
void watch;

function localIPs(): string[] {
  const ips: string[] = [];
  try {
    for (const info of Deno.networkInterfaces()) {
      if (info.family === "IPv4" && !info.address.startsWith("127.")) {
        ips.push(info.address);
      }
    }
  } catch {
    // 忽略网络接口读取失败
  }
  return ips;
}

function openBrowser(url: string): void {
  const [cmd, ...args] = Deno.build.os === "windows"
    ? ["cmd", "/c", "start", "", url]
    : Deno.build.os === "darwin"
    ? ["open", url]
    : ["xdg-open", url];

  try {
    new Deno.Command(cmd, { args }).spawn();
  } catch (err) {
    console.warn(`[dev] 无法自动打开浏览器：${err}`);
  }
}
