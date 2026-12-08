# 顶部导航与 Logo 布局分析

- 范围：`src/html/header.ts`、`styles/base/docs.scss`（`.doc-header*`、`.doc-brand*`、`.doc-nav*`）、`src/app.ts`（选中态逻辑）
- 日期：2026-12-07

## 1. 现状结构

修改前：

```html
<header class="doc-header">
  <div class="doc-header-inner">
    <div class="doc-header-bar">
      <a class="doc-brand">          <!-- 只有 logo 图 + GUI badge -->
        <img />
        <span class="doc-brand-badge">GUI</span>
      </a>
      <div class="doc-nav">          <!-- 重复容器 -->
        <nav class="doc-nav">        <!-- 内层也是 doc-nav -->
          <a href="/guide">guide</a>
          ...
        </nav>
        <div class="doc-actions">    <!-- actions 被包进 nav 外层 -->
          ...
        </div>
      </div>
    </div>
  </div>
</header>
```

样式要点：`.doc-header-bar` 用 `justify-content: space-between`，`.doc-nav` 两处都设 `gap: 1.5rem`。

## 2. 发现的问题

### 2.1 导航没有选中状态

- HTML 链接没有标识当前模块的属性/类。
- `app.ts` 没有任何监听路由变化、更新导航状态的逻辑。
- 样式里也没有 `.is-active` 规则。

结果：点击 `ele`、`comps` 后导航外观不变，用户无法判断当前在哪个模块。

### 2.2 Logo 布局问题

- 品牌区只有图片和 `GUI` 徽标，缺少品牌名，视觉上像“孤立的图标 + 标签”。
- `img` 固定 `height: 2rem`，没有 `width: auto` / `display: block`，在不同缩放下容易与文字基线错位。
- 徽标 `font-size: 0.75rem`、`padding: 0.125rem 0.5rem`，与 2rem 的 logo 比例不协调。
- `.doc-brand` 的 `gap: 0.5rem` 对“图 + 名 + 徽标”三个元素偏紧。

### 2.3 header 三段布局被嵌套打乱

- `doc-brand`、外层 `div.doc-nav`、`doc-actions` 才是 `doc-header-bar` 的三个 flex 子项；
  但 `doc-actions` 被包在 `div.doc-nav` 内部，导致：
  - `doc-header-bar` 的 `space-between` 实际只作用于“brand / nav 外层”两段；
  - `nav` 与 `actions` 之间的间距由内层 `gap` 决定，和 brand 与 nav 的间距不一致；
  - 重复的 `.doc-nav` 容器让 `gap` 叠加，窄屏时更容易挤压。

### 2.4 其他观察

- header 没有背景与底部分隔线，滚动时与内容混在一起。
- 导航链接没有统一的 padding/圆角/字号，hover 只有颜色变化，点击区域偏小。
- `themeToggle` 目前只有结构，没有绑定切换逻辑（另见后续建议）。

## 3. 修复内容

### 3.1 HTML 结构（`src/html/header.ts`）

- 改为三个平级子项：`doc-brand` / `doc-nav` / `doc-actions`，去掉重复的 `div.doc-nav`。
- 品牌区补品牌名：`img` + `funxdata` 文字 + `GUI` 徽标。
- 导航链接增加 `data-nav="home|ele|comps|themes|icons"`，供选中态逻辑使用。
- 补充 `aria-label`（品牌链接、GitHub、主题切换）。

### 3.2 样式（`styles/base/docs.scss`）

- `.doc-header`：白底 + `border-bottom: 1px solid var(--border-color-100)`。
- `.doc-header-inner`：去掉 `margin-left: 16rem`，header 全宽，logo 贴页面左侧。
- `.doc-header-bar`：`height: 4rem`、`padding: 0 1.5rem`、`justify-content: space-between`、`gap: 1.5rem`。
- `.doc-header-right`：`margin-left: auto`，把导航、主题切换、GitHub 按钮整体靠右。
- `.doc-brand`：`gap: 0.625rem`、`flex: 0 0 auto`。
- `.doc-brand img`：`height: 1.75rem; width: auto; display: block`。
- `.doc-brand-name`：`1rem / 800`，颜色 `--color-gray-900`。
- `.doc-brand-badge`：`0.625rem / 600`，`padding: 0.25rem 0.375rem`，背景 `--theme-brand`。
- `.doc-nav`：`gap: 0.25rem`、`flex: 1`。
- `.doc-nav a`：`padding: 0.375rem 0.75rem`、圆角 `0.375rem`、字号 `0.875rem`、颜色 `--color-gray-600`。
- `.doc-nav a:hover`：文字 `--color-gray-900` + 背景 `--bg-gray-50`。
- `.doc-nav a.is-active`：文字 `--theme-brand` + 背景 `--bg-gray-50` + `font-weight: 600`。
- `.doc-actions`：`gap: 0.75rem`、`flex: 0 0 auto`。

### 3.3 选中态逻辑（`src/app.ts`）

```ts
const updateNavActive = () => {
  const path = location.pathname === "/" ? "/guide" : location.pathname;
  for (const link of document.querySelectorAll("a[data-nav]")) {
    const key = link.dataset.nav ?? "";
    const active = path === `/${key}` || path.startsWith(`/${key}/`);
    link.classList.toggle("is-active", active);
  }
};
updateNavActive();
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-nav]");
  if (link) setTimeout(updateNavActive, 0);
});
window.addEventListener("popstate", updateNavActive);
GlobalPagesRouter.init(initialPath);
updateNavActive();
```

- 根路径 `/` 归一化为 `/guide`。
- 子路由（`/ele/overview` 等）命中前缀时，对应顶层 nav 也高亮。
- 点击后 `setTimeout(0)` 等待 router 完成 `pushState` 再读取路径。
- 浏览器前进/后退通过 `popstate` 更新。
- `init` 之后再执行一次，覆盖初始跳转。

## 4. 验证

| 检查 | 结果 |
| --- | --- |
| `deno check src/app.ts src/html/header.ts` | 通过 |
| `deno task build:funxdocs` | 通过（产物包含 `.doc-nav a.is-active`、`.doc-brand-name`） |

浏览器确认项：

1. 首次打开 `/`：`home` 高亮。
2. 点击 `ele`/`comps`/`themes`/`icons`：对应项高亮，其余恢复。
3. 进入子路由（如 `/ele/overview`）：`ele` 保持高亮。
4. 浏览器后退：高亮同步。
5. 窄屏：logo、导航、GitHub/主题切换不重叠。

## 5. 后续建议

- `themeToggle` 目前没有绑定切换逻辑，建议补上 `document.documentElement.classList.toggle("dark")` 与本地存储。
- 导航在窄屏（<768px）可折叠为菜单按钮，当前仍是横向排列。
- 选中态可增加 `aria-current="page"`，提升可访问性。
