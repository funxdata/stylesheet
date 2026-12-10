/**
 * 整页预览共用的主题与静态链接工具。
 *
 * 页面模板预览（`tpl_preview.ts`）与 Chat 页面预览（`chat_preview.ts`）共用这里：
 * 主题切换按钮、深浅色应用、预览内的链接拦截。
 */

export const themeModeButtons = (): string => `
  <div class="theme-preview-actions">
    <button class="vg-btn btn-size-sm" type="button" data-theme-mode="light">浅色</button>
    <button class="vg-btn btn-size-sm" type="button" data-theme-mode="dark">深色</button>
  </div>
`;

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

/** 预览内只展示效果，不触发站内路由跳转。 */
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
