import { aside } from "../html/aside.ts";
import { docmain } from "../html/docmain.ts";
import { data_guide_json } from "@/src/cloudapi/guide_data.ts";
import { load_ui_pages } from "./ui_route.ts";
import type { Tpl } from "@funxdata/pages/tplstype";

// deno-lint-ignore no-explicit-any
const TplToHtml = (globalThis as any)["TplToHtml"] as Tpl;

/** 指南（guide）文档页：左侧菜单来自 docs/guide，内容按路由加载。 */
const init_guide = () => {
  const container = document.getElementById("container") as HTMLElement;
  container.innerHTML = TplToHtml.renderString(aside, { navdata: data_guide_json }) + docmain;
  const path = location.pathname === "/guide" || location.pathname === "/guide/"
    ? "/guide/home"
    : location.pathname;
  void load_ui_pages(path);
};

init_guide();

const updateNavActive = (globalThis as Record<string, unknown>)["updateNavActive"];
if (typeof updateNavActive === "function") updateNavActive();
