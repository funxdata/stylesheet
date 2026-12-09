import { HttpClient } from "./request.ts";

/**
 * icons web 包版本：与 `dytes.json` 的 `dependencies-web.icons` 保持一致。
 * 升级图标包时先改 `dytes.json`，再执行 `dytes install web icons`，页面会从
 * 本地同版本的 `ic.json` 读取图标清单。
 */
export const ICONS_VERSION = "0.1.2";

/**
 * icons 产物目录：走 dytes 本地安装（应用根 `web/icons/`），不直连 CDN。
 * `icons@0.1.1` 起的 CDN 产物 Content-Type 是 application/octet-stream，
 * 浏览器会拒绝把它当作样式表加载（dytes#42）。
 */
export const ICONS_BASE = "./web/icons";

/** CDN 不可用时的兜底图标，保证页面仍有内容可看。 */
const FALLBACK_ICONS = [
  "app",
  "close",
  "home",
  "search",
  "setting",
  "user",
];

export interface IconManifest {
  /** 图标名（不含 `icon-` 前缀），按字母排序。 */
  names: string[];
  version: string;
  /** 是否成功从 CDN 读取；false 表示用了兜底列表。 */
  fromCdn: boolean;
}

/**
 * 读取 icons 包的 ic.json（图标名 → 码点映射）。
 * 图标 class 使用 `icon-` 前缀，即 `<i class="icon-home"></i>`。
 */
export const load_icons = async (): Promise<IconManifest> => {
  try {
    const http = new HttpClient({ baseURL: ICONS_BASE, timeout: 8000 });
    const res = await http.get<Record<string, number>>("/ic.json");
    if (!res.ok || !res.data || typeof res.data !== "object") {
      throw new Error(`ic.json 响应异常：${res.status}`);
    }

    const names = Object.keys(res.data).sort((a, b) => a.localeCompare(b));
    if (names.length === 0) throw new Error("ic.json 为空");

    return { names, version: ICONS_VERSION, fromCdn: true };
  } catch {
    return { names: [...FALLBACK_ICONS], version: ICONS_VERSION, fromCdn: false };
  }
};
