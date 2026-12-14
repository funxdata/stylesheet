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

export interface ScenarioOption {
  key: string;
  title: string;
}

/** 场景切换下拉：用 `vg-dropdowns-modules` 替代原生 select，统一明暗主题外观。 */
export const scenarioSelect = (
  options: ScenarioOption[],
  current: string,
): string => {
  const active = options.find((item) => item.key === current) ?? options[0];
  return `
    <div class="theme-preview-select vg-dropdowns-modules" data-scenario-select>
      <div class="vg-dropdowns-title">
        <button class="vg-btn btn-size-sm" type="button" aria-haspopup="listbox" aria-expanded="false">
          <span class="names">${active.title}</span>
          <i class="vg-icon icon-down" aria-hidden="true"></i>
        </button>
      </div>
      <ul class="vg-dropdowns-content hide" role="listbox">
        ${
    options.map((item) =>
      `<li class="vg-dropdowns-li${
        item.key === active.key ? " select" : ""
      }" role="option" data-scenario-value="${item.key}" aria-selected="${
        item.key === active.key
      }"><span>${item.title}</span></li>`
    ).join("")
  }
      </ul>
    </div>`;
};

let scenarioDismissBound = false;

const closeScenarioSelects = (except?: HTMLElement): void => {
  for (
    const select of document.querySelectorAll<HTMLElement>(
      "[data-scenario-select]",
    )
  ) {
    if (except && select === except) continue;
    select.querySelector(".vg-dropdowns-content")?.classList.add("hide");
    select.querySelector(".vg-dropdowns-title > button")?.setAttribute(
      "aria-expanded",
      "false",
    );
  }
};

const bindScenarioDismiss = (): void => {
  if (scenarioDismissBound) return;
  scenarioDismissBound = true;

  document.addEventListener("click", (event) => {
    const target = event.target as Node | null;
    for (
      const select of document.querySelectorAll<HTMLElement>(
        "[data-scenario-select]",
      )
    ) {
      if (target && select.contains(target)) continue;
      closeScenarioSelects(select);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeScenarioSelects();
  });
};

/** 绑定场景切换下拉：点击展开、点击选项跳转、点外部或按 Esc 收起。 */
export const bindScenarioSelect = (
  root: ParentNode,
  navigate: (key: string) => void,
): void => {
  bindScenarioDismiss();
  const select = root.querySelector<HTMLElement>("[data-scenario-select]");
  if (!select) return;

  const trigger = select.querySelector<HTMLButtonElement>(
    ".vg-dropdowns-title > button",
  );
  const panel = select.querySelector<HTMLElement>(".vg-dropdowns-content");
  if (!trigger || !panel) return;

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    const hidden = panel.classList.toggle("hide");
    trigger.setAttribute("aria-expanded", String(!hidden));
  });

  panel.addEventListener("click", (event) => {
    const item = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-scenario-value]",
    );
    const value = item?.dataset.scenarioValue;
    if (!value) return;
    panel.classList.add("hide");
    trigger.setAttribute("aria-expanded", "false");
    navigate(value);
  });
};
