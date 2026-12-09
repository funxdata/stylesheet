import { marked } from "../../assets/marked.js";
import { load_md } from "@/src/cloudapi/loadfile.ts";
import { renderThemePreview } from "./theme_preview.ts";
import { renderChatPreview } from "./chat_preview.ts";
import { aside } from "../html/aside.ts";
import { docmain } from "../html/docmain.ts";
import { data_themes_json } from "@/src/cloudapi/themes_data.ts";
import type { Tpl } from "@funxdata/pages/tplstype";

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

/** 会改变文档本身或加载外部资源的 HTML 不适合做内联预览。 */
const UNSAFE_PREVIEW = /<(link|script|style|meta|title|head|html|body)\b/i;

/** 将 markdown 中的 html 代码块同时渲染为可视化预览。 */
const withHtmlPreviews = (html: string): string => {
  const template = document.createElement("template");
  template.innerHTML = html;

  for (const code of template.content.querySelectorAll("pre > code.language-html")) {
    const pre = code.parentElement;
    if (!pre) continue;

    const source = code.textContent ?? "";
    // 避免预览 <link> / <body> 等标签影响整个文档（例如 README 的 CDN 示例）
    if (UNSAFE_PREVIEW.test(source)) continue;

    const preview = document.createElement("div");
    preview.className = "doc-preview";
    preview.innerHTML = source;
    // 浮层组件在固定高度的展示框内静态呈现，而不是覆盖整个页面
    if (isOverlayDemo(preview)) preview.classList.add("doc-preview-stage");
    pre.before(preview);
  }

  return template.innerHTML;
};

/** 在 themes 文档内容顶部插入「预览主题」入口。 */
const ensureThemePreviewEntry = (markdown: HTMLElement): void => {
  const content = markdown.parentElement;
  if (!content || content.querySelector(".theme-preview-entry")) return;

  const entry = document.createElement("div");
  entry.className = "theme-preview-entry";
  entry.innerHTML = `
    <a class="vg-btn btn-type-brand btn-size-sm" href="/themes/preview">
      <i class="vg-icon icon-eye p-left" aria-hidden="true"></i>
      <span>预览主题</span>
    </a>`;
  content.prepend(entry);
};

export const load_ui_pages = async (path: string): Promise<void> => {
  const updateNavActive = (globalThis as Record<string, unknown>)["updateNavActive"];
  if (typeof updateNavActive === "function") updateNavActive();

  // 主题整页组合预览：不使用 markdown 文档布局
  if (path === "/themes/preview") {
    const container = document.getElementById("container");
    if (container) await renderThemePreview(container);
    return;
  }

  // Chat 页面场景预览
  if (path.startsWith("/themes/chat-")) {
    const container = document.getElementById("container");
    if (container) {
      await renderChatPreview(container, path.replace("/themes/", ""));
    }
    return;
  }

  // 从整页预览返回其它 themes 页面时，预览替换了文档骨架，需要恢复
  if (path.startsWith("/themes/") && !document.getElementById("markdown-doc-body")) {
    const container = document.getElementById("container");
    const TplToHtml = (globalThis as Record<string, unknown>)["TplToHtml"] as
      | Tpl
      | undefined;
    if (container && TplToHtml) {
      container.innerHTML = TplToHtml.renderString(aside, { navdata: data_themes_json }) +
        docmain;
    }
  }

  const markdown = document.getElementById("markdown-doc-body") as
    | HTMLElement
    | null;
  if (!markdown) return;

  if (path.startsWith("/themes/") && path !== "/themes/markdown") {
    ensureThemePreviewEntry(markdown);
  }

  const mdText = await load_md(path);
  const html = await marked.parse(mdText);
  markdown.innerHTML = withHtmlPreviews(html);
};
