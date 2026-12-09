import type { Tpl } from "@funxdata/pages/tplstype";
import { tpl_footer, tpl_header, tpl_main } from "@funxdata/template/uicomps";
import { marked } from "../../assets/marked.js";
import { load_md } from "@/src/cloudapi/loadfile.ts";
import { aside } from "../html/aside.ts";
import { data_themes_json } from "@/src/cloudapi/themes_data.ts";

/**
 * 主题整页预览：把 HeaderDoc / AsideDoc / Doc / Footer 组合到一个画布中，
 * 用于观察 light / dark 主题下的整体配色、间距与层级关系。
 *
 * 结构与交互参考 `@funxdata/template` 的模块预览页：
 * 顶部工具栏 + 可滚动的整页画布 + 主题切换。
 */

const getTpl = (): Tpl | undefined =>
  (globalThis as Record<string, unknown>)["TplToHtml"] as Tpl | undefined;

const render = (tpl: string, data: Record<string, unknown>): string => {
  const TplToHtml = getTpl();
  return TplToHtml ? TplToHtml.renderString(tpl, data) : "";
};

export const themeModeButtons = (): string => `
  <div class="theme-preview-actions">
    <button class="vg-btn btn-size-sm" type="button" data-theme-mode="light">浅色</button>
    <button class="vg-btn btn-size-sm" type="button" data-theme-mode="dark">深色</button>
  </div>
`;

const previewShell = (body: string): string => `
<div class="theme-preview">
  <div class="theme-preview-bar">
    <a class="theme-preview-back" href="/themes/home">← 主题文档</a>
    <strong class="theme-preview-title">整页预览</strong>
    <span class="theme-preview-desc">HeaderDoc + AsideDoc + Doc + Footer</span>
    ${themeModeButtons()}
  </div>
  <div class="theme-preview-stage">
    <div class="theme-preview-canvas" id="theme-preview-canvas">${body}</div>
  </div>
</div>
`;

const headerData = {
  logo: "/assets/logo.png",
  name: "Piksel UI",
  href: "/themes/home",
  nav: [
    { title: "指南", href: "#" },
    { title: "元素", href: "#" },
    { title: "组件", href: "#" },
    { title: "主题", href: "#", active: true },
  ],
};

const footerData = {
  text: "© 2026 funxdata · 主题组合预览",
  links: [
    { title: "主题说明", href: "/themes/home" },
    { title: "文档框架", href: "/themes/doc" },
  ],
};

/** 应用主题到根节点与 body，并同步工具栏按钮状态。 */
export const applyTheme = (dark: boolean): void => {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  document.body.classList.toggle("dark", dark);
  document.body.classList.toggle("light", !dark);

  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // 忽略存储失败
  }

  const siteToggle = document.getElementById("themeToggle") as
    | HTMLInputElement
    | null;
  if (siteToggle) siteToggle.checked = dark;

  for (
    const button of document.querySelectorAll<HTMLElement>("[data-theme-mode]")
  ) {
    button.classList.toggle(
      "select",
      button.dataset.themeMode === (dark ? "dark" : "light"),
    );
  }
};

export const bindThemeSwitch = (): void => {
  for (
    const button of document.querySelectorAll<HTMLElement>("[data-theme-mode]")
  ) {
    button.addEventListener("click", () => {
      applyTheme(button.dataset.themeMode === "dark");
    });
  }

  let saved: string | null = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    saved = null;
  }
  const initial = saved
    ? saved === "dark"
    : document.documentElement.classList.contains("dark") ||
      document.body.classList.contains("dark");
  applyTheme(initial);
};

/** 预览内只展示组合效果，不触发站内路由跳转。 */
export const bindStaticLinks = (root: HTMLElement): void => {
  root.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    // 移除 href，避免路由在捕获阶段拦截点击
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
    }, true);
  });
};

export const renderThemePreview = async (
  container: HTMLElement,
): Promise<void> => {
  document.title = "整页预览 · funxdata ui";
  container.innerHTML =
    `<div class="theme-preview-loading">正在组合页面…</div>`;

  const [markdown] = await Promise.all([
    load_md("/themes/preview"),
  ]);

  const asideHtml = render(aside, { navdata: data_themes_json });
  const headerHtml = render(tpl_header, headerData);
  const mainHtml = render(tpl_main, {
    body: `<div class="markdown-body">${await marked.parse(markdown)}</div>`,
  });
  const footerHtml = render(tpl_footer, footerData);

  container.innerHTML = previewShell(`
    ${headerHtml}
    <div class="theme-preview-content">
      ${asideHtml}
      ${mainHtml}
    </div>
    ${footerHtml}
  `);

  bindThemeSwitch();
  const canvas = document.getElementById("theme-preview-canvas");
  if (canvas) bindStaticLinks(canvas);
};
