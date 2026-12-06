import { marked } from "../../assets/marked.js";
import { load_md } from "@/src/cloudapi/loadfile.ts";

export const load_ui_pages = async (path: string): Promise<void> => {
  const markdown = document.getElementById("markdown-doc-content") as
    | HTMLElement
    | null;
  if (!markdown) return;

  const mdText = await load_md(path);
  markdown.innerHTML = await marked.parse(mdText);
};
