import { marked } from "../../assets/marked.js";
import { load_md } from "@/src/cloudapi/loadfile.ts";

/** 将 markdown 中的 html 代码块同时渲染为可视化预览。 */
const withHtmlPreviews = (html: string): string => {
  const template = document.createElement("template");
  template.innerHTML = html;

  for (const code of template.content.querySelectorAll("pre > code.language-html")) {
    const pre = code.parentElement;
    if (!pre) continue;

    const preview = document.createElement("div");
    preview.className = "doc-preview";
    preview.innerHTML = code.textContent ?? "";
    pre.before(preview);
  }

  return template.innerHTML;
};

export const load_ui_pages = async (path: string): Promise<void> => {
  const updateNavActive = (globalThis as Record<string, unknown>)["updateNavActive"];
  if (typeof updateNavActive === "function") updateNavActive();

  const markdown = document.getElementById("markdown-doc-body") as
    | HTMLElement
    | null;
  if (!markdown) return;

  const mdText = await load_md(path);
  const html = await marked.parse(mdText);
  markdown.innerHTML = withHtmlPreviews(html);
};
