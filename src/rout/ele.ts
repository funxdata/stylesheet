import { aside } from "../html/aside.ts";
import { docmain } from "../html/docmain.ts";
import { data_ele_json } from "@/src/cloudapi/ele_data.ts";
import { load_ui_pages } from "./ui_route.ts";
import type { Tpl } from "@funxdata/pages/tplstype";

// deno-lint-ignore no-explicit-any
const TplToHtml = (globalThis as any)["TplToHtml"] as Tpl;

/** 元素（ele）文档页：左侧菜单来自 docs/ele，内容按路由加载。 */
const init_ele = () => {
  const container = document.getElementById("container") as HTMLElement;
  container.innerHTML = TplToHtml.renderString(aside, { navdata: data_ele_json }) + docmain;
  const path = location.pathname === "/ele" || location.pathname === "/ele/"
    ? "/ele/color"
    : location.pathname;
  void load_ui_pages(path);
};

init_ele();

(globalThis as Record<string, unknown>)["updateNavActive"]?.();
