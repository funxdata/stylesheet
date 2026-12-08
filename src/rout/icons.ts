import { icons_page } from "../html/icons.ts";
import { load_icons } from "../cloudapi/icons.ts";

/** 复制到剪贴板的完整用法片段。 */
const snippet = (name: string): string => `<i class="icon-${name}"></i>`;

/** 图标页：从 icons 包的 ic.json 读取全量图标，网格展示 + 搜索 + 点击复制。 */
export const init_icons = async (): Promise<void> => {
  const container = document.getElementById("container") as HTMLElement;
  container.innerHTML = icons_page;

  const grid = document.getElementById("mianIcons") as HTMLElement;
  const input = document.getElementById("icons-search-input") as HTMLInputElement;
  const meta = document.getElementById("icons-meta") as HTMLElement;

  const { names, version, fromCdn } = await load_icons();

  const frag = document.createDocumentFragment();
  for (const name of names) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "icons-item";
    item.dataset.name = name;
    item.title = `点击复制 ${snippet(name)}`;

    const glyph = document.createElement("i");
    glyph.className = `icon-${name} icons-glyph`;
    glyph.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.className = "icons-name";
    label.textContent = name;

    item.append(glyph, label);
    frag.append(item);
  }
  grid.replaceChildren(frag);

  meta.textContent = fromCdn
    ? `icons ${version} · 共 ${names.length} 个图标 · class 前缀 icon-`
    : `无法读取 icons ${version} 的 ic.json，当前展示 ${names.length} 个兜底图标`;

  const filter = (): void => {
    const keyword = input.value.trim().toLowerCase();
    let visible = 0;
    for (const item of grid.querySelectorAll<HTMLElement>(".icons-item")) {
      const match = (item.dataset.name ?? "").toLowerCase().includes(keyword);
      item.style.display = match ? "" : "none";
      if (match) visible++;
    }
    grid.dataset.empty = visible === 0 ? "true" : "false";
  };
  input.addEventListener("input", filter);

  grid.addEventListener("click", async (event) => {
    const item = (event.target as Element).closest(".icons-item") as HTMLElement | null;
    if (!item) return;

    const name = item.dataset.name ?? "";
    try {
      await navigator.clipboard?.writeText(snippet(name));
    } catch {
      // 忽略剪贴板不可用（http 非安全上下文等）
    }

    const label = item.querySelector<HTMLElement>(".icons-name");
    const original = label?.textContent ?? name;
    item.classList.add("is-copied");
    if (label) label.textContent = "已复制";
    setTimeout(() => {
      item.classList.remove("is-copied");
      if (label) label.textContent = original;
    }, 800);
  });
};

init_icons();

const updateNavActive = (globalThis as Record<string, unknown>)["updateNavActive"];
if (typeof updateNavActive === "function") updateNavActive();
