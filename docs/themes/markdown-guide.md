# Markdown 模块规范与分析（markdown-guide）

本页是 Markdown 排版模块的独立说明：`funxmark.css` 负责把 Markdown 渲染结果
（`.markdown-body`）排成可读的文档样式。它是独立产物，可以被任意项目单独引入，
也可以与 `funxui.css` / `funxdocs.css` 组合使用。

渲染效果对照页见 [Markdown 渲染示例](/themes/markdown)。

---

## 1. 文件职责

| 文件 | 职责 |
| --- | --- |
| `styles/funxmark.scss` | 唯一源码：所有 Markdown token 与规则 |
| `assets/funxmark.css` | 构建产物，随仓库提交并通过 dytes 发布到 CDN |
| `src/styles.ts` | 文档站按环境加载 `styles/funxmark.scss` 或 `assets/funxmark.css` |
| `src/rout/ui_route.ts` | 用 `marked` 解析 Markdown，并把 ` ```html ` 代码块渲染为预览 |

构建与发布：

```bash
deno task build:funxmark      # styles/funxmark.scss -> assets/funxmark.css
deno task view                # 开发服务器，实时编译 styles/funxmark.scss
```

产物入口：`dytes.json` 的 `exports` 声明 `./assets/funxmark.css -> funxmark.css`；
Release workflow 会校验 CDN 上 `funxmark.css` 的 `Content-Type: text/css`。
CDN 地址形如：

```text
https://packages.funxdata.com/webs/stylesheet/<version>/funxmark.css
```

`styles/base/docs.scss` 不再包含任何 `.markdown-body` 规则，只保留文档站布局；
修改 Markdown 样式只改 `funxmark.scss`。

---

## 2. 设计原则

1. **Token 优先**：颜色、圆角、间距、字体全部通过 `--fm-*` 变量使用，
   规则里不写死颜色（代码语法高亮 token 在变量中集中定义）。
2. **自带 fallback**：每个 `var()` 都提供默认值，例如
   `var(--color-gray-900, #1f2328)`；脱离本项目单独引入时仍可完整渲染。
3. **主题只覆盖 token**：站点在 `html` / `body` 上挂 `.light` / `.dark`，
   暗色只覆盖差异变量，不复制整套规则；同时兼容 `[data-theme="dark"]` 属性。
4. **代码块固定深色**：`--fm-code-*` 不随主题变化，浅色 / 暗色下都有稳定对比度；
   行内代码、表格隔行、引用块跟随主题。
5. **规则分区只增不改**：按 15 个分区组织，新规则追加到对应分区末尾，避免破坏覆盖顺序。
6. **结构源自 github-markdown-css 5.9.0**：变量统一重命名为 `--fm-*`，保持与社区输出类名的兼容。

---

## 3. 使用方式

### 3.1 单独引入

```html
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.15/funxmark.css">
<div class="markdown-body">
  <!-- marked / markdown-it 渲染后的 HTML -->
</div>
```

上例含 `<link>` 标签，文档站不会把它渲染成预览，只展示源码。

### 3.2 与 funxui / funxdocs 配合

```text
funxmark.css    Markdown 排版（独立，可单独引入）
funxui.css      基础组件与主题变量（button、input、颜色 token…）
funxdocs.css    文档站布局（doc-shell、doc-aside、doc-content）
funxchat.css    聊天模板（tpl-chat-*）
```

- 四个产物互不 `@use`，只通过 CSS 变量协作；
- 仅引入 `funxmark.css` 时使用内置 fallback 颜色；同时引入 `funxui.css` 时，
  变量自动升级为项目主题色；
- 文档站的加载顺序：`funxmark.scss` → `funxui.scss` → `funxchat.scss` → `funxdocs.scss`
  （生产环境对应 `assets/*.css` 同序）。

### 3.3 主题切换

```html
<html class="light">…</html>
<html class="dark">…</html>

<!-- 非本站项目也可用属性切换 -->
<html data-theme="dark">…</html>
```

`funxmark.scss` 中的主题选择器：

```scss
.dark .markdown-body,
[data-theme="dark"] .markdown-body { /* 只覆盖差异 token */ }
```

### 3.4 文档站渲染链路

```text
docs/**/*.md
  -> src/cloudapi/loadfile.ts 读取文本
  -> marked.parse 生成 HTML
  -> src/rout/ui_route.ts 的 withHtmlPreviews 处理 HTML 示例预览
  -> 注入 #markdown-doc-body（class="markdown-body"）
```

`withHtmlPreviews` 会把每个 ` ```html ` 代码块同步渲染成可视化预览；
含 `<link>` / `<script>` / `<style>` / `<meta>` / `<title>` / `<head>` / `<html>` / `<body>`
的片段会被跳过，含全屏浮层类（如 `vg-dialog`、`vg-drawers`、`vg-open-folder`）的预览
会加上 `.doc-preview-stage` 限高展示。

---

## 4. Token 体系

所有 token 定义在 `.markdown-body` 上，主题覆盖只改值不改名。

### 4.1 字体

| Token | 说明 |
| --- | --- |
| `--fm-font-sans` | 正文无衬线字体栈 |
| `--fm-font-mono` | 代码等宽字体栈 |

### 4.2 文本

| Token | 默认值 | 说明 |
| --- | --- | --- |
| `--fm-fg` | `--color-gray-900` | 标题、强调、strong |
| `--fm-fg-body` | `--color-gray-700` | 正文 |
| `--fm-fg-muted` | `--color-gray-500` | 引用、脚注、次要说明 |
| `--fm-fg-subtle` | `--color-gray-400` | 最弱信息 |
| `--fm-accent` | `--theme-brand` | 链接、焦点轮廓、引用左边框 |

### 4.3 背景与边框

| Token | 浅色 | 暗色 |
| --- | --- | --- |
| `--fm-bg` | `transparent` | `transparent` |
| `--fm-bg-subtle` | `--bg-gray-50`（fallback `#f6f8fa`） | `#161c1a` |
| `--fm-bg-inset` | `--bg-gray-100`（fallback `#eef1f3`） | `#1d2522` |
| `--fm-border` | `--border-color-200`（fallback `#d1d9e0`） | `#2a3330` |
| `--fm-border-muted` | `--border-color-100`（fallback `#e6eaed`） | `#1f2724` |

> 注意：项目变量 `--bg-gray-50` 在暗色主题下仍是浅色，所以 `--fm-bg-subtle`
> 在 `.dark` 里必须显式覆盖，不能直接复用项目变量。

### 4.4 语义色

| Token | 映射 | 用途 |
| --- | --- | --- |
| `--fm-danger` | `--theme-error`（fallback `#d1242f`） | caution 提示块、错误文字 |
| `--fm-warn` | `--theme-warn`（fallback `#9a6700`） | warning 提示块 |
| `--fm-success` | `--color-success`（fallback `#1a7f37`） | tip 提示块 |
| `--fm-info` | `--theme-info`（fallback `#0969da`） | note / important 提示块 |

### 4.5 代码与语法高亮

| Token | 值 / 说明 |
| --- | --- |
| `--fm-code-bg` | 浅色 `#0f172a`，暗色 `#0a0e14`（固定深色系） |
| `--fm-code-fg` | `#e5e7eb` |
| `--fm-code-border` | 浅色 `#1e293b`，暗色 `#1a2330` |
| `--fm-syn-comment` | 注释 |
| `--fm-syn-keyword` | 关键字 |
| `--fm-syn-string` | 字符串 |
| `--fm-syn-constant` | 常量、数字 |
| `--fm-syn-entity` | 函数名、类名 |
| `--fm-syn-variable` | 变量、参数 |
| `--fm-syn-tag` | HTML 标签 |
| `--fm-syn-heading` | 标题标记 |
| `--fm-syn-list` | 列表标记 |
| `--fm-syn-inserted-bg` / `--fm-syn-inserted-fg` | diff 新增 |
| `--fm-syn-deleted-bg` / `--fm-syn-deleted-fg` | diff 删除 |

### 4.6 尺寸与间距

| Token | 值 | 用途 |
| --- | --- | --- |
| `--fm-radius-sm` / `md` / `lg` | `0.25rem` / `0.5rem` / `0.75rem` | 行内代码、代码块、图片 |
| `--fm-gap-xs` / `sm` / `md` / `lg` | `0.25rem` / `0.5rem` / `1rem` / `1.5rem` | 列表、块间距 |
| `--fm-content-gap` | `1rem` | 段落下边距 |

### 4.7 基础排版值

| 属性 | 值 |
| --- | --- |
| `font-size` | `16px`（窄屏 ≤768px 为 `15px`） |
| `line-height` | `1.75` |
| `font-weight` | `400` |
| `word-wrap` | `break-word` |
| `-webkit-text-size-adjust` | `100%` |

---

## 5. 规则分区与结构分析

`funxmark.scss` 共 15 个分区，修改时按分区定位：

| 分区 | 内容 | 关键行为与分析 |
| --- | --- | --- |
| 1. Token | 所有 `--fm-*` 定义，`.dark` / `.light` / `[data-theme]` 覆盖 | 规则只消费变量，主题覆盖最小化 |
| 2. 基础与行内元素 | 首尾边距、链接、strong/em/del/mark/small/sub/sup/abbr、焦点轮廓、clearfix | 链接无下划线、hover 出现下划线并偏移 `text-underline-offset`；焦点环用 `--fm-accent` |
| 3. 标题 | h1–h6、锚点 `.anchor` | 标题用 `html .markdown-body h1..h6` 提高优先级；h1 底部 1px 线、h2 顶部 1px 线形成章节分隔 |
| 4. 段落与间距 | `p` 与块级元素统一 `margin-bottom` | 段落下边距 `--fm-content-gap`，块级统一 `--fm-gap-md` |
| 5. 列表 | ul/ol、嵌套类型、任务列表、定义列表 | 嵌套 ol 依次用小写罗马数字 / 小写字母；任务列表去掉 list-style 并定位复选框 |
| 6. 引用块 | `blockquote` | 左侧 3px 品牌色边线 + `--fm-bg-subtle` 底 + muted 文字 |
| 7. 代码 | 行内 code、代码块 pre、`pl-*` 语法高亮、kbd | 行内代码浅底跟随主题，pre 固定深色并可横向滚动；kbd 用边框与内阴影模拟按键 |
| 8. 表格 | 块级表格、横向滚动、隔行、对齐类 | `display:block; width:max-content; max-width:100%; overflow:auto`，长表格不压缩而是滚动；偶数行浅底 |
| 9. 图片与媒体 | img、figure、figcaption | 图片限宽 + 小圆角；`align=left/right` 保留外边距；图注居中弱化 |
| 10. 分隔线 | `hr` | 0.25em 高度的浅色条，非边框实现 |
| 11. 折叠块 | `details` / `summary` | `summary` 设为 `list-item` 并显示鼠标手型；标题嵌在 summary 内时去掉线框 |
| 12. 脚注 | `.footnotes`、`[data-footnote-ref]` | 脚注区顶部细线；引用编号自动补 `[ ]`；`:target` 定位高亮 |
| 13. 提示块 | `.markdown-alert` 及五类变体 | 左侧 0.25em 色条 + 浅底；note / important 用 info 色、tip 用 success、warning 用 warn、caution 用 danger |
| 14. 响应式 | ≤768px | 正文字号降到 15px，标题与代码块、表格同步收紧 |
| 15. 打印 | `@media print` | 黑白输出，代码块与行内代码补边框，外链 URL 以 `::after` 展开，隐藏锚点 |

### 5.1 为什么要用 `html .markdown-body h1..h6`

`funxdocs.css` 里的 `.light h1..h6` / `.dark h1..h6` 与 `.markdown-body h1..h6`
同优先级且后加载，不加 `html` 前缀会被覆盖（实测 h1 会从 36px 变成 48px）。
新增对标题的覆盖规则时，同样要保证优先级高于 `.light` / `.dark` 作用域规则。

### 5.2 为什么代码块固定深色

浅色主题下深色代码块对比度高、视觉稳定；暗色主题下再略微压暗背景（`#0a0e14`）
即可保持层次。若跟随主题在明暗间切换，阅读代码时需要重新适应对比度，
因此 `--fm-code-*` 不随 `.light` / `.dark` 变化。

---

## 6. Markdown 语法与输出对照

| Markdown 语法 | 输出结构 / 类名 | 样式落点 |
| --- | --- | --- |
| `#` ~ `######` | `h1` ~ `h6`，可选 `.anchor` | 分区 3 |
| 段落 | `p` | 分区 4 |
| 链接 | `a`（无 href 时继承文字色） | 分区 2 |
| 强调 | `strong` / `b` / `em` / `dfn` / `del` / `mark` | 分区 2 |
| 上下标、小字 | `sub` / `sup` / `small` / `abbr[title]` | 分区 2 |
| 无序 / 有序列表 | `ul` / `ol` / 嵌套列表 | 分区 5 |
| 任务列表 | `.task-list-item`、`.task-list-item-checkbox` | 分区 5 |
| 定义列表 | `dl` / `dt` / `dd` | 分区 5 |
| 引用 | `blockquote` | 分区 6 |
| 行内代码 | `code` / `tt` / `samp` | 分区 7 |
| 围栏代码块 | `pre > code.language-*`，高亮 span 使用 `pl-*` | 分区 7 |
| 键盘按键 | `kbd` | 分区 7 |
| 表格 | `table` / `thead` / `tbody` / `th` / `td`；对齐类 `.tables-align-center` / `.tables-align-right` | 分区 8 |
| 图片 | `img`、`figure`、`figcaption` | 分区 9 |
| 分隔线 | `hr` | 分区 10 |
| 折叠块 | `details` / `summary` | 分区 11 |
| 脚注 | `.footnotes`、`[data-footnote-ref]`、`li:target` | 分区 12 |
| 提示块（GitHub 风格） | `.markdown-alert.markdown-alert-{note,tip,important,warning,caution}`、`.markdown-alert-title` | 分区 13 |

### 6.1 语法高亮 `pl-*` 映射

| `pl-*` 类 | 对应 token | 含义 |
| --- | --- | --- |
| `.pl-c` | `--fm-syn-comment` | 注释 |
| `.pl-c1`、`.pl-s .pl-v` | `--fm-syn-constant` | 常量、数字 |
| `.pl-e`、`.pl-en` | `--fm-syn-entity` | 函数名、类名 |
| `.pl-smi`、`.pl-s .pl-s1` | `--fm-code-fg` | 变量引用 |
| `.pl-ent` | `--fm-syn-tag` | HTML 标签/实体 |
| `.pl-k` | `--fm-syn-keyword` | 关键字 |
| `.pl-s`、`.pl-pds`、`.pl-sr` 系列 | `--fm-syn-string` | 字符串 |
| `.pl-v`、`.pl-smw` | `--fm-syn-variable` | 变量、参数 |
| `.pl-bu`、`.pl-ii`、`.pl-c2` | `--fm-syn-deleted-*` | 无效 / 删除标记 |
| `.pl-ml` | `--fm-syn-list` | Markdown 列表标记 |
| `.pl-mh`、`.pl-ms` | `--fm-syn-heading` | Markdown 标题标记 |
| `.pl-mi` / `.pl-mb` | `--fm-code-fg` | 斜体 / 粗体标记 |
| `.pl-md` | `--fm-syn-deleted-fg` + `-bg` | diff 删除行 |
| `.pl-mi1` | `--fm-syn-inserted-fg` + `-bg` | diff 新增行 |
| `.pl-mc` | `--fm-syn-variable` + 浅透明白 | 高亮块 |
| `.pl-mdr` | `--fm-syn-entity` | 元信息指令 |

> 语法高亮由 marked 的 highlight 回调或 Prism 输出 `pl-*` 类；如果后续换成
> Shiki 内联样式方案，这些规则保留也不会冲突。

### 6.2 提示块类型

| 类名 | 语义色 | 视觉效果 |
| --- | --- | --- |
| `markdown-alert-note` | `--fm-info` | 左侧蓝灰条 + 浅底 |
| `markdown-alert-tip` | `--fm-success` | 左侧绿色条 + 浅底 |
| `markdown-alert-important` | `--fm-info` | 左侧信息色条 |
| `markdown-alert-warning` | `--fm-warn` | 左侧警告色条 |
| `markdown-alert-caution` | `--fm-danger` | 左侧危险色条 |

---

## 7. 布局与分析要点

- **容器约定**：固定使用 `.markdown-body`；文档站的 `src/html/docmain.ts` 与
  `src/rout/ui_route.ts` 都按该 class 注入内容，不要改容器类名。
- **表格自适应策略**：默认 `display: block` + `width: max-content` 让宽表横向滚动；
  需要满宽表格时，在具体页面为容器加覆盖，不要改全局规则。
- **代码块滚动**：`pre` 使用 `overflow: auto`，长行不折行，保持代码语义；
  代码块内 `code` 取消行内代码的边距与背景，继承 `pre` 的配色。
- **行内元素的 token 复用**：行内代码、`mark`、kbd 都复用 `--fm-bg-subtle` /
  `--fm-bg-inset` / `--fm-border`，主题切换时无需额外规则。
- **fenced code 与预览**：文档站会把 ` ```html ` 片段渲染为预览；纯 Markdown 使用方
  只需关心 `marked` 输出的标准 HTML 结构。
- **明暗模式**：暗色覆盖仅包含 10 个有差异的 token；新增 token 时如果两种主题下取值
  不同，需在 `.dark .markdown-body` 中补覆盖并检查对比度。

---

## 8. 扩展与维护

### 8.1 新增一条 Markdown 规则

1. 判断属于哪个分区；
2. 在对应分区末尾追加规则；
3. 颜色只用 `--fm-*` 或 `var(--color-*, fallback)`；
4. `deno task build:funxmark` 后在浅色 / 暗色下各看一次。

### 8.2 新增一个 token

1. 在分区 1 添加 `--fm-xxx: var(--项目变量, fallback)`；
2. 如需暗色差异，在 `.dark .markdown-body` 中覆盖；
3. 同步更新本文档第 4 节与本仓库 `docs/dev/funxmark.md` 的 token 表。

### 8.3 支持新的 Markdown 语法

以 `markdown-alert` 为例：

1. 在分区 13 增加类名规则；
2. 语义色使用 `--fm-danger` / `--fm-warn` / `--fm-success` / `--fm-info`；
3. 在 Markdown 渲染示例的对应子页（`/themes/markdown-*`）补充渲染样例。

### 8.4 常见修改场景

| 需求 | 改哪里 |
| --- | --- |
| 调整正文字号 / 行高 | 分区 1 的 `font-size` / `line-height` 与分区 4 的 `p` 规则 |
| 调整标题层级 | 分区 3（保持 `html .markdown-body` 前缀） |
| 改代码块配色 | 分区 1 的 `--fm-code-*` 与 `--fm-syn-*` |
| 表格改成满宽 | 具体页面容器覆盖，不改分区 8 全局规则 |
| 增加提示块类型 | 分区 13 |
| 窄屏字号 | 分区 14 |

---

## 9. 已知约束

1. 容器 class 固定为 `.markdown-body`；
2. 源文件由 `github-markdown-css 5.9.0` 变量化而来，类名与社区输出保持一致；
3. 语法高亮依赖 `pl-*` 类；
4. 表格默认横向滚动，满宽由页面侧覆盖；
5. `--bg-gray-50` 在暗色下仍是浅色，禁止直接用于 Markdown 背景；
6. 标题覆盖规则必须保持 `html .markdown-body` 前缀（见 5.1）；
7. 旧 `assets/markdown.min.css` 已移除，不要在页面中继续引用。

---

## 10. 验收清单

- [ ] `deno task build:funxmark` 成功，产物包含 `.markdown-body` token
- [ ] 浅色 / 暗色切换后，正文、表格、引用块颜色同步
- [ ] 代码块在两种主题下对比度 ≥ 4.5:1
- [ ] 长表格出现横向滚动条
- [ ] 任务列表、脚注、折叠块、`markdown-alert` 五类提示块正常
- [ ] `/guide`、`/ele`、`/comps`、`/themes` 文档页无视觉回归
- [ ] 窄屏（≤768px）字号与间距正常
- [ ] 打印样式隐藏锚点、展开外链地址

---

## 11. 相关文档

- 渲染效果示例：[Markdown 渲染示例](/themes/markdown)
  - [基础与行内排版](/themes/markdown-basic)
  - [列表与表格](/themes/markdown-lists)
  - [代码与高亮](/themes/markdown-code)
  - [图片与媒体](/themes/markdown-media)
  - [提示块与折叠](/themes/markdown-alerts)
- 模板结构总览：[模板结构（structure）](/themes/structure)
- 主题机制：[主题说明](/themes/home)
- 样式架构：[`docs/dev/scss-architecture.md`](../dev/scss-architecture.md)
- 开发规范：[`docs/dev/funxmark.md`](../dev/funxmark.md)
