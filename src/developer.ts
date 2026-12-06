import type { Tpl } from "@funxdata/pages/tplstype";
import * as comps from "@funxdata/template/uicomps";
import { button_tpl } from "@funxdata/template/uiele";
import * as chatComps from "./developer/chat/index.ts";
import { demos } from "./developer/index.ts";
import { modules } from "./developer/modules.ts";
import type { DeveloperDemo, DeveloperModule } from "./developer/types.ts";

const waitForTpl = async (): Promise<Tpl> => {
  for (let i = 0; i < 50; i++) {
    const tpl = (globalThis as Record<string, unknown>)["TplToHtml"] as Tpl | undefined;
    if (tpl) return tpl;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("TplToHtml 未加载，请检查 uxpages/browser.js");
};

const TplToHtml = await waitForTpl();

const register = (name: string, value: unknown) => {
  if (typeof value === "string") {
    TplToHtml.loadTemplate(name, value);
  }
};

for (const [name, value] of Object.entries(comps)) {
  register(name, value);
}
register("button_tpl", button_tpl);
register("tpl_pagination", comps.pagination);

register("chat_aside_header", chatComps.aside_header);
register("chat_aside_body", chatComps.aside_body);
register("chat_aside_footer", chatComps.aside_footer);
register("chat_screen_header", chatComps.screen_header);
register("chat_screen_body", chatComps.screen_body);
register("chat_screen_footer", chatComps.screen_footer);
register("chat_input", chatComps.chatinput_tpl);

for (const demo of demos) {
  register(demo.id, demo.template);
}

const root = document.getElementById("developer-app") as HTMLElement;
root.innerHTML = `
  <aside class="dev-nav">
    <h1>Template 样式测试</h1>
    <p class="dev-version">@funxdata/template 0.1.15</p>
    <div class="dev-group">
      <p class="dev-group-title">页面模板</p>
      <nav id="dev-list" class="dev-list"></nav>
    </div>
    <div class="dev-group">
      <p class="dev-group-title">组件模块</p>
      <nav id="dev-modules" class="dev-list"></nav>
    </div>
  </aside>
  <main class="dev-main">
    <header class="dev-header">
      <div class="dev-header-text">
        <h2 id="dev-title"></h2>
        <p id="dev-desc"></p>
      </div>
      <a
        id="dev-report"
        class="dev-report"
        href="https://github.com/funxdata/template/issues/new"
        target="_blank"
        rel="noreferrer"
      >反馈模板问题</a>
    </header>
    <div id="dev-preview" class="dev-preview"></div>
  </main>
`;

const list = document.getElementById("dev-list") as HTMLElement;
const moduleList = document.getElementById("dev-modules") as HTMLElement;
const title = document.getElementById("dev-title") as HTMLElement;
const desc = document.getElementById("dev-desc") as HTMLElement;
const report = document.getElementById("dev-report") as HTMLAnchorElement;
const preview = document.getElementById("dev-preview") as HTMLElement;

/** 生成带预填内容的 template 仓库 issue 链接。 */
const setReport = (label: string, detail: string) => {
  const issueTitle = `[${label}] 样式/结构问题反馈`;
  const body = [
    `模块：${label}`,
    `样式入口：${detail}`,
    "",
    "现象：",
    "",
    "复现步骤：",
    "",
    "期望：",
    "",
  ].join("\n");
  report.href = "https://github.com/funxdata/template/issues/new" +
    `?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(body)}`;
  report.textContent = `反馈 ${label} 的模板问题`;
};

/** 按需加载样式：页面模板使用 funxui，组件模块只加载自身 CSS。 */
const setStyles = (hrefs: string[]) => {
  for (const link of document.querySelectorAll<HTMLLinkElement>("link[data-dev-style]")) {
    link.remove();
  }
  for (const href of hrefs) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.devStyle = "true";
    document.head.appendChild(link);
  }
};

const setActive = (activeId: string) => {
  for (const button of document.querySelectorAll<HTMLButtonElement>("button[data-id]")) {
    button.classList.toggle("active", button.dataset.id === activeId);
  }
};

const showDemo = (demo: DeveloperDemo) => {
  setStyles([
    "./assets/funxui.css",
    ...(demo.id === "chat" ? ["./assets/funxchat.css"] : []),
  ]);
  title.textContent = demo.title;
  desc.textContent = demo.description ?? "";
  setReport(demo.title, `src/developer/${demo.id}.ts（页面模板）`);
  try {
    preview.innerHTML = TplToHtml.renderString(demo.template, demo.data);
  } catch (error) {
    preview.innerHTML = `<pre class="dev-error">${
      error instanceof Error ? error.message : String(error)
    }</pre>`;
  }
  setActive(demo.id);
};

const showModule = (module: DeveloperModule) => {
  setStyles([`./${module.css}`]);
  title.textContent = module.title;
  desc.textContent = `${module.description ?? ""} · 只加载 ${module.css}`;
  setReport(module.title, module.css);
  if (module.template) {
    try {
      preview.innerHTML = TplToHtml.renderString(module.template, module.data ?? {});
    } catch (error) {
      preview.innerHTML = `<pre class="dev-error">${
        error instanceof Error ? error.message : String(error)
      }</pre>`;
    }
  } else {
    preview.innerHTML = module.html ?? "";
  }
  setActive(module.id);
};

for (const demo of demos) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.id = demo.id;
  button.textContent = demo.title;
  button.addEventListener("click", () => showDemo(demo));
  list.appendChild(button);
}

for (const module of modules) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.id = module.id;
  button.textContent = module.title;
  button.addEventListener("click", () => showModule(module));
  moduleList.appendChild(button);
}

showDemo(demos[0]);
