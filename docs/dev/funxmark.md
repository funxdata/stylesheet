# funxmark.css —— Markdown 样式规范

- 源码：`styles/funxmark.scss`
- 产物：`assets/funxmark.css`
- 构建：`deno task build:funxmark`
- 引入：`<link rel="stylesheet" href="./assets/funxmark.css">`
- 适用容器：`<div class="markdown-body">…</div>`

`funxmark.css` 是从 `github-markdown-css` 源码化而来的独立 Markdown 样式库，
替代原来的第三方 `assets/markdown.min.css`。它只依赖 CSS 变量，不依赖
`funxui.css` / `funxdocs.css`，可以被任意项目单独引入。

---

## 1. 文件职责

| 文件 | 职责 |
| --- | --- |
| `styles/funxmark.scss` | 唯一源码，所有 Markdown 规则与 token 都在这里 |
| `assets/funxmark.css` | 构建产物，提交到仓库并随 dytes 发布 |
| `docs/dev/funxmark.md` | 本规范，修改前先读 |
| `issues/013-markdown-css-优化清单.md` | 迁移背景与问题记录 |

`styles/base/docs.scss` **不再包含任何 `.markdown-body` 规则**，只保留文档站布局。
如果发现 Markdown 样式问题，改 `funxmark.scss`，不要改 `docs.scss`。

---

## 2. 设计原则

1. **Token 优先**：所有颜色、圆角、间距、字体都通过 `--fm-*` 变量使用，
   规则里不写死颜色（语法高亮 token 除外）。
2. **自带 fallback**：每个 `var()` 都写默认值，例如
   `var(--color-gray-900, #1f2328)`，脱离本项目时仍能正常渲染。
3. **主题跟随 `.light` / `.dark`**：站点在 `html` / `body` 上挂 class，
   暗色只覆盖 `--fm-*` token，不复制规则。
4. **代码块固定深色**：`--fm-code-*` 不随主题变化，保证代码在浅色/暗色下
   都有稳定对比度；行内代码、表格隔行、引用块跟随主题。
5. **规则只增不改**：新增能力放到对应分区的末尾，避免破坏已有覆盖顺序。

---

## 3. Token 表

### 3.1 字体

| Token | 说明 |
| --- | --- |
| `--fm-font-sans` | 正文无衬线字体栈 |
| `--fm-font-mono` | 代码等宽字体栈 |

### 3.2 文本

| Token | 默认值 | 说明 |
| --- | --- | --- |
| `--fm-fg` | `--color-gray-900` | 标题、强调文字 |
| `--fm-fg-body` | `--color-gray-700` | 正文 |
| `--fm-fg-muted` | `--color-gray-500` | 引用、脚注、次要说明 |
| `--fm-fg-subtle` | `--color-gray-400` | 占位、最弱信息 |
| `--fm-accent` | `--theme-brand` | 链接、焦点轮廓、引用左边框 |

### 3.3 背景与边框

| Token | 浅色 | 暗色 |
| --- | --- | --- |
| `--fm-bg` | `transparent` | `transparent` |
| `--fm-bg-subtle` | `--bg-gray-50` | `#161c1a` |
| `--fm-bg-inset` | `--bg-gray-100` | `#1d2522` |
| `--fm-border` | `--border-color-200` | `#2a3330` |
| `--fm-border-muted` | `--border-color-100` | `#1f2724` |

> 注意：项目变量 `--bg-gray-50` 在暗色主题下仍是浅色，所以 `--fm-bg-subtle`
> 在 `.dark` 里必须显式覆盖，不能直接复用。

### 3.4 语义色

| Token | 映射 | 用途 |
| --- | --- | --- |
| `--fm-danger` | `--theme-error` | caution 提示块、删除文本 |
| `--fm-warn` | `--theme-warn` | warning 提示块 |
| `--fm-success` | `--color-success` | tip 提示块 |
| `--fm-info` | `--theme-info` | note / important 提示块 |

### 3.5 代码与语法高亮

| Token | 说明 |
| --- | --- |
| `--fm-code-bg` / `--fm-code-fg` / `--fm-code-border` | 代码块背景、文字、边框（固定深色） |
| `--fm-syn-comment` | 注释 |
| `--fm-syn-keyword` | 关键字 |
| `--fm-syn-string` | 字符串 |
| `--fm-syn-constant` | 常量、数字 |
| `--fm-syn-entity` | 函数名、类名 |
| `--fm-syn-variable` | 变量、参数 |
| `--fm-syn-tag` | HTML 标签 |
| `--fm-syn-heading` | 标题标记 |
| `--fm-syn-list` | 列表标记 |
| `--fm-syn-inserted-*` / `--fm-syn-deleted-*` | diff 增删 |

语法高亮对应 `pl-*` 类，由 marked 的 highlight 输出或 Prism 生成。

### 3.6 尺寸

| Token | 值 | 用途 |
| --- | --- | --- |
| `--fm-radius-sm` / `md` / `lg` | 0.25 / 0.5 / 0.75rem | 行内代码、代码块、图片 |
| `--fm-gap-xs` / `sm` / `md` / `lg` | 0.25 / 0.5 / 1 / 1.5rem | 列表、块间距 |
| `--fm-content-gap` | 1rem | 段落下边距 |

---

## 4. 规则分区

`funxmark.scss` 按以下顺序组织，修改时按分区定位：

| 分区 | 内容 |
| --- | --- |
| 1. Token | 所有 `--fm-*` 定义与 `.light` / `.dark` 覆盖 |
| 2. 基础 | 首尾边距、链接、强调、行内元素、焦点轮廓 |
| 3. 标题 | h1–h6、锚点 |
| 4. 段落 | p 与块级元素的统一间距 |
| 5. 列表 | ul/ol、嵌套类型、任务列表、定义列表 |
| 6. 引用块 | blockquote |
| 7. 代码 | 行内 code、代码块 pre、pl-* 语法高亮、kbd |
| 8. 表格 | 块级 + 横向滚动、隔行、对齐 |
| 9. 图片与媒体 | img、figure、figcaption |
| 10. 分隔线 | hr |
| 11. 折叠块 | details / summary |
| 12. 脚注 | footnotes |
| 13. 提示块 | markdown-alert 五种类型 |
| 14. 响应式 | 768px 以下收紧字号与间距 |
| 15. 打印 | 黑白输出、链接展开 |

---

## 5. 主题实现

站点在根节点切换 class：

```html
<html class="light">…</html>
<html class="dark">…</html>
```

`funxmark.scss` 中：

```scss
.dark .markdown-body,
[data-theme="dark"] .markdown-body {
  --fm-bg-subtle: #161c1a;
  /* 只覆盖差异 token */
}
```

同时支持 `[data-theme]`，方便非本站项目用属性切换主题。

---

## 6. 扩展方式

### 6.1 新增一条 Markdown 规则

1. 判断属于哪个分区；
2. 在分区末尾追加规则；
3. 颜色只用 `--fm-*` 或 `var(--color-*, fallback)`；
4. 构建并在浅色/暗色下各看一次。

### 6.2 新增一个 token

1. 在分区 1 添加 `--fm-xxx: var(--项目变量, fallback)`；
2. 如需暗色差异，在 `.dark .markdown-body` 里覆盖；
3. 更新本文档第 3 节的 token 表。

### 6.3 支持新的 Markdown 语法

以 `markdown-alert` 为例：

1. 在分区 13 增加类名规则；
2. 语义色使用 `--fm-danger` / `--fm-warn` 等；
3. 补充验收页面（可用 `/ele/shadow` 之类的文档页做样例）。

---

## 7. 与 funxui / funxdocs 的关系

```
funxui.css     基础组件（button、input…）
funxdocs.css   文档站布局（doc-shell、doc-aside、markdown 容器）
funxmark.css   Markdown 渲染（独立，可单独引入）
funxchat.css   聊天模板
```

- 三者互不 `@use`，只通过 CSS 变量协作；
- 仅用 funxmark 的项目会得到带 fallback 的完整 Markdown 样式；
- 同时使用 funxui 时，变量自动升级为项目主题色；
- 文档站 `index.html` 的加载顺序：`funxmark.css` → `funxui.css` → `funxdocs.css`。

---

## 8. 构建与发布

```bash
# 构建
deno task build:funxmark

# 开发时实时编译（src/styles.ts 按需加载 styles/funxmark.scss）
deno task view
```

发布走 tag 触发的 Release workflow：

- `dytes.json` 的 `exports` 已包含 `./assets/funxmark.css → funxmark.css`；
- workflow 会校验 CDN 上的 `funxmark.css` 的 Content-Type 为 `text/css`；
- CDN 地址：`https://packages.funxdata.com/webs/stylesheet/<version>/funxmark.css`。

---

## 9. 常见修改场景

| 需求 | 改哪里 |
| --- | --- |
| 调整正文字号/行高 | 分区 1 的 `font-size` / `line-height`，以及分区 4 的 p 规则 |
| 调整标题层级 | 分区 3 |
| 改代码块配色 | 分区 1 的 `--fm-code-*` 与 `--fm-syn-*` |
| 表格改成自适应用满宽 | 分区 8 的 `table`（默认 `display:block; width:max-content` 保证横向滚动） |
| 增加提示块类型 | 分区 13 |
| 窄屏字号 | 分区 14 |

---

## 10. 已知约束

1. 容器 class 固定为 `.markdown-body`（`src/rout/ui_route.ts` 渲染时使用）。
2. 语法高亮依赖 `pl-*` 类；如果后续换用 Shiki 等输出内联样式，本节的 `pl-*` 规则可以保留，不会冲突。
3. 表格默认横向滚动；需要满宽时给具体页面加容器类覆盖，不要改全局规则。
4. `--bg-gray-50` 在暗色下是浅色，禁止直接用于 Markdown 背景。
5. 删除旧 `assets/markdown.min.css` 后，不要再在页面里引用它。
6. **标题字号规则写作 `html .markdown-body h1..h6`**：`funxdocs.css` 里的
   `.light h1..h6` / `.dark h1..h6` 与 `.markdown-body h1..h6` 同优先级且后加载，
   不加 `html` 前缀会被覆盖（实测 h1 会从 36px 变成 48px）。新增对标题的覆盖规则时，
   同样需要保证优先级高于 `.light/.dark` 作用域规则。

---

## 11. 验收清单

- [ ] `deno task build:funxmark` 构建成功，产物包含 `.markdown-body` token
- [ ] 浅色 / 暗色切换后，正文、表格、引用块颜色同步
- [ ] 代码块在两种主题下对比度 ≥ 4.5:1
- [ ] 长表格出现横向滚动条
- [ ] 任务列表、脚注、折叠块、`markdown-alert` 正常
- [ ] `/guide`、`/ele`、`/comps`、`/themes` 文档页无视觉回归
- [ ] 窄屏（≤768px）字号与间距正常
- [x] `index.html` 不再引用 `markdown.min.css`（样式由 `src/styles.ts` 加载）
