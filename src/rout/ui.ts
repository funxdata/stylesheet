import { aside } from "../html/aside.ts";
import { docmain } from "../html/docmain.ts";
import { data_ui_json } from "@/src/cloudapi/ui_data.ts"
import { load_ui_pages } from "./ui_route.ts";
import { Tpl } from "@funxdata/pages/tplstype";
// deno-lint-ignore no-explicit-any
const TplToHtml = (globalThis as any)["TplToHtml"] as Tpl;

const init_docs = () => {
  const document_container = document.getElementById("container") as HTMLElement;
  document_container.innerHTML = TplToHtml.renderString(aside,{navdata:data_ui_json})+docmain;
  const path = location.pathname === "/ui" || location.pathname === "/ui/"
    ? "/ui/intro"
    : location.pathname;
  void load_ui_pages(path);
}

init_docs()
