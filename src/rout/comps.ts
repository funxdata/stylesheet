import { aside } from "../html/aside.ts";
import { docmain } from "../html/docmain.ts";
import { data_comps_json } from "@/src/cloudapi/comps_data.ts";
import { load_ui_pages } from "./ui_route.ts";
import type { Tpl } from "@funxdata/pages/tplstype";

// deno-lint-ignore no-explicit-any
const TplToHtml = (globalThis as any)["TplToHtml"] as Tpl;

/** 组件（comps）文档页：左侧菜单来自 docs/comps，内容按路由加载。 */
const init_comps = () => {
  const container = document.getElementById("container") as HTMLElement;
  container.innerHTML = TplToHtml.renderString(aside, { navdata: data_comps_json }) + docmain;
  const path = location.pathname === "/comps" || location.pathname === "/comps/"
    ? "/comps/home"
    : location.pathname;
  void load_ui_pages(path);
};

init_comps();

(globalThis as Record<string, unknown>)["updateNavActive"]?.();
