import { marked } from "../../assets/marked.js";
import { load_md } from "@/src/cloudapi/loadfile.ts";

/** 全屏浮层类组件的根类名。 */
const OVERLAY_CLASSES = [
  "vg-image-preview",
  "vg-dialog",
  "vg-drawers",
  "vg-open-folder",
  "vg-headers-preview-container",
  "vg-loading",
];

/** 判断预览内容是否包含全屏浮层，避免预览直接盖住整个文档页。 */
const isOverlayDemo = (root: HTMLElement): boolean =>
  Array.from(root.querySelectorAll<HTMLElement>("*")).some((el) =>
    OVERLAY_CLASSES.some((name) => el.classList.contains(name)) ||
    el.style.position === "fixed"
  );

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
    // 浮层组件在固定高度的展示框内静态呈现，而不是覆盖整个页面
    if (isOverlayDemo(preview)) preview.classList.add("doc-preview-stage");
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
