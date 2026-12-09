import { aside } from "../html/aside.ts";
import { docmain } from "../html/docmain.ts";
import { data_themes_json } from "@/src/cloudapi/themes_data.ts";
import { load_ui_pages } from "./ui_route.ts";
import type { Tpl } from "@funxdata/pages/tplstype";

// deno-lint-ignore no-explicit-any
const TplToHtml = (globalThis as any)["TplToHtml"] as Tpl;

/** 主题（themes）文档页：左侧菜单来自 docs/themes（模板结构 + 主题说明）。 */
const init_themes = () => {
  const container = document.getElementById("container") as HTMLElement;

  // 整页预览（页面模板 / Chat 页面）：不使用 markdown 文档布局
  if (
    location.pathname.startsWith("/themes/tpl-") ||
    location.pathname.startsWith("/themes/chat-")
  ) {
    container.innerHTML = `<div class="theme-preview-loading">正在组合页面…</div>`;
    return;
  }

  container.innerHTML = TplToHtml.renderString(aside, { navdata: data_themes_json }) + docmain;
  const path = location.pathname === "/themes" || location.pathname === "/themes/"
    ? "/themes/home"
    : location.pathname;
  void load_ui_pages(path);
};

init_themes();

const updateNavActive = (globalThis as Record<string, unknown>)["updateNavActive"];
if (typeof updateNavActive === "function") updateNavActive();
