import "./styles.ts";
import type { PagesRouterInfo, Route } from "@funxdata/pages/routtype";
import { data_ele_json } from "@/src/cloudapi/ele_data.ts";
import { data_comps_json } from "@/src/cloudapi/comps_data.ts";
import { data_guide_json } from "@/src/cloudapi/guide_data.ts";
import { data_themes_json } from "@/src/cloudapi/themes_data.ts";
// deno-lint-ignore no-explicit-any
const GlobalPagesRouter = (globalThis as any)["GlobalPagesRouter"] as PagesRouterInfo;
import { header } from "./html/header.ts";
import { container } from "./html/aside.ts";
import { load_ui_pages } from "./rout/ui_route.ts";

const document_app = document.getElementById("app") as HTMLElement;
document_app.insertAdjacentHTML("beforeend", header);
document_app.insertAdjacentHTML("beforeend", container);

interface NavItem {
  rout: string;
  title?: string;
  name?: string;
  haschild?: boolean;
  item?: NavItem[];
}

/** 为导航数据注册路由：点击后加载对应页面模块，并挂上 markdown 加载 hook。 */
const registerRoutes = (data: NavItem[], loadjs: string): void => {
  for (const element of data) {
    if (element.haschild && element.item) {
      for (const item of element.item) {
        const route = GlobalPagesRouter.on(item.rout, item.title ?? item.name ?? "");
        if (route) {
          route.loadjs = loadjs;
          route.hook = () => load_ui_pages(route.pathname);
        }
      }
    } else {
      const route = GlobalPagesRouter.on(element.rout, element.name ?? element.title ?? "");
      if (route) {
        route.loadjs = loadjs;
        route.hook = () => load_ui_pages(route.pathname);
      }
    }
  }
};

const ele_node = GlobalPagesRouter.on("/ele", "元素") as Route;
ele_node.loadjs = "./src/rout/ele.ts";

const comps_node = GlobalPagesRouter.on("/comps", "组件") as Route;
comps_node.loadjs = "./src/rout/comps.ts";

const themes_node = GlobalPagesRouter.on("/themes", "主题") as Route;
themes_node.loadjs = "./src/rout/themes.ts";

const icons_node = GlobalPagesRouter.on("/icons", "图标") as Route;
icons_node.loadjs = "./src/rout/icons.ts";

const guide_node = GlobalPagesRouter.on("/guide", "指南") as Route;
guide_node.loadjs = "./src/rout/guide.ts";

registerRoutes(data_ele_json as NavItem[], "./src/rout/ele.ts");
registerRoutes(data_comps_json as NavItem[], "./src/rout/comps.ts");
registerRoutes(data_guide_json as NavItem[], "./src/rout/guide.ts");
registerRoutes(data_themes_json as NavItem[], "./src/rout/themes.ts");

/** 根据当前路径更新顶部导航选中态（guide/ele/comps/themes/icons）。 */
const updateNavActive = (): void => {
  const path = location.pathname === "/" ? "/guide" : location.pathname;
  for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-nav]")) {
    const key = link.dataset.nav ?? "";
    const active = path === `/${key}` || path.startsWith(`/${key}/`);
    link.classList.toggle("is-active", active);
    link.classList.toggle("select", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
    if (!active && link.classList.length === 0) link.removeAttribute("class");
  }
};

updateNavActive();
(globalThis as Record<string, unknown>)["updateNavActive"] = updateNavActive;
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest("a[data-nav]");
  if (link) setTimeout(updateNavActive, 0);
});
window.addEventListener("popstate", updateNavActive);

const initialPath = location.pathname === "/" ? "/guide" : location.pathname;
GlobalPagesRouter.init(initialPath);
updateNavActive();

/** 主题开关：切换 html/body 的 dark class，并记住选择。 */
const initThemeToggle = (): void => {
  const toggle = document.getElementById("themeToggle") as HTMLInputElement | null;
  if (!toggle) return;
  const root = document.documentElement;

  const apply = (dark: boolean): void => {
    root.classList.toggle("dark", dark);
    root.classList.toggle("light", !dark);
    document.body.classList.toggle("dark", dark);
    document.body.classList.toggle("light", !dark);
    toggle.checked = dark;
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // 忽略存储失败
    }
  };

  let saved: string | null = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    saved = null;
  }
  const initial = saved
    ? saved === "dark"
    : document.body.classList.contains("dark") || root.classList.contains("dark");
  apply(initial);
  toggle.addEventListener("change", () => apply(toggle.checked));
};

initThemeToggle();
