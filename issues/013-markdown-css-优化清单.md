# Markdown 样式优化清单（github-markdown-css）

- 关联文件：`styles/funxmark.scss`、`assets/funxmark.css`、`index.html`、`view.html`、`dytes.json`
- 参考：<https://sindresorhus.com/github-markdown-css/>
- 状态：**已实施方案 C（源码化），2026-12-08 完成迁移**
- 迁移结果：
  - 新增 `styles/funxmark.scss` → `assets/funxmark.css`（独立产物，token 化、跟随 light/dark）
  - 删除第三方 `assets/markdown.min.css`，`index.html` / `view.html` 改为引用 funxmark
  - `styles/base/docs.scss` 中的 12 条 `.markdown-body` 规则已迁出
  - `dytes.json` exports 增加 `funxmark.css`，`deno.json` 增加 `build:funxmark`
  - 长期维护规范见 `docs/dev/funxmark.md`
- 日期：2026-12-08

## 1. 现状盘点

| 项 | 现状 |
| --- | --- |
| 本地版本 | `github-markdown-css@5.2.0`（jsDelivr clean-css 压缩版，23,654 字节） |
| 最新版本 | `5.9.0`（31,068 字节） |
| 引用位置 | `index.html:9`，加载顺序在 `funxui.css`(11)、`funxdocs.css`(13) 之前 |
| 主题机制 | 只有 `@media (prefers-color-scheme: dark/light)`，**没有任何 `.dark` / `.light` 选择器** |
| 变量体系 | `--fgColor-*` / `--bgColor-*` / `--borderColor-*` / `--color-prettylights-*` |
| 站点覆盖 | `styles/base/docs.scss:374-447`，共 12 条 `.markdown-body` 规则 |
| 发布关系 | `markdown.min.css` **不在** `dytes.json` 的 `exports` 中，只供文档站本地引用，不随 CDN 发布 |

### 当前覆盖的 12 条规则

`h1`、`h2`、`h3`、`h4`、`p`、`pre`、`pre code`、`code`、`table`、`th/td`、`th`、`blockquote`。

### 本地 5.2.0 能力检测

| 能力 | 本地 5.2.0 | 5.9.0 |
| --- | --- | --- |
| `[data-theme]` 支持 | 无 | 有 |
| `markdown-alert` | 无 | 有 |
| `snippet-clipboard`（代码复制按钮） | 无 | 有 |
| `footnotes` | 有 | 有（更完整） |
| `task-list` | 有 | 有 |
| `pl-*` 语法高亮 | 有 | 有 |

## 2. 问题清单

### P0：主题切换不同步（最严重）

站点的主题开关给 `html` / `body` 加 `dark` / `light` class，而 markdown 样式只响应系统级
`prefers-color-scheme`。两者不一致时：

- 系统为暗色、站点切到亮色 → markdown 正文仍是暗色 token；
- 系统为亮色、站点切到暗色 → markdown 正文仍是亮色，出现"深色页面 + 浅色正文"。

证据：`assets/markdown.min.css` 中 `@media (prefers-color-scheme:dark)` 与 `light` 各 1 处，
`.dark` / `.light` 选择器 0 处。

### P1：覆盖规则缺口

`docs.scss` 只覆盖了 12 个选择器，以下内容完全沿用第三方默认样式，与站点视觉不一致：

| 缺失项 | 说明 |
| --- | --- |
| `h5` / `h6` | 字号、颜色未对齐站点排版 |
| `a` | 链接颜色仍是 GitHub 蓝，未使用 `--theme-brand` |
| `ul` / `ol` / `li` | 行高、间距、标记颜色未统一 |
| `hr` | 分隔线颜色/粗细未统一 |
| `img` | 圆角、最大宽度、暗色边框未处理 |
| `kbd` | 键盘样式未处理 |
| `details` / `summary` | 折叠块样式未处理 |
| `footnotes` | 脚注区字号、分隔线未统一 |
| `task-list` | 任务列表复选框对齐未处理 |
| `markdown-alert` | 5.2.0 无此能力（升级后需要覆盖） |
| `strong` / `em` / `del` / `mark` | 强调与高亮颜色未统一 |
| 表格隔行 | 官方 `nth-child(2n)` 背景未覆盖 |

### P1：表格被改成 `width: 100%`，破坏横向滚动

`docs.scss:426` 把表格覆盖为 `width: 100%`，而官方是：

```css
display: block;
width: max-content;
max-width: 100%;
overflow: auto;
```

结果：列多的表格被压缩换行，而不是出现横向滚动条。中后台文档的长表格会明显变形。

### P1：代码块固定深色，与主题无关

`docs.scss:405` 把 `pre` 固定为 `background: #0f172a; color: #e5e7eb`：

- 暗色主题下与页面背景对比不足；
- 与官方 `--bgColor-muted` 体系脱节；
- 没有利用官方的 `pl-*` 语法高亮（背景被覆盖后部分 token 对比度下降）；
- 5.2.0 没有代码复制按钮（`snippet-clipboard`）。

### P2：变量体系没打通

markdown 用 `--fgColor-default`、`--bgColor-default` 等，站点用 `--color-gray-*`、`--bg-*`、
`--border-color-*`。两套变量并行，导致每个选择器都要手写覆盖，无法一处改全局生效。

### P2：版本落后

本地 5.2.0，最新 5.9.0。5.9.0 额外提供：

```
github-markdown-light.css
github-markdown-dark.css
github-markdown-dark-dimmed.css
github-markdown-dark-high-contrast.css
github-markdown-light-colorblind.css
github-markdown-dark-colorblind.css
```

其中 light / dark 两个独立文件正好可以用于"按站点主题切换"。

### P2：引用顺序脆弱

覆盖能否生效依赖 `index.html` 中 `markdown.min.css` 在 `funxdocs.css` 之前。如果以后调整
顺序，`docs.scss` 的覆盖会静默失效。

## 3. 方案对比

| 方案 | 做法 | 优点 | 缺点 |
| --- | --- | --- | --- |
| **A. 变量映射（短期推荐）** | 在 `docs.scss` 里给 `.markdown-body` 定义 `--fgColor-*` / `--bgColor-*` / `--borderColor-*`，值映射到项目变量，并在 `.light` / `.dark` 作用域下覆盖 | 单文件、主题联动、改动最小、不动第三方文件 | 仍需维护变量映射表 |
| B. 升级 + 双文件 | 升级 5.9.0，页面按主题动态切换 `github-markdown-light.css` / `github-markdown-dark.css` | 官方维护、能力最全 | 需要 JS 切 `<link>` 或构建注入，多一个请求 |
| C. 源码化 | 把所需规则并入 `styles/base/docs.scss`，随 `funxdocs.css` 一起发布，删除第三方文件 | 彻底统一、可随 CDN 发布 | 维护成本高，需要跟进官方更新 |

**推荐路径**：先做 A 解决 P0/P1；中期做 B 升级 5.9.0 并引入 light/dark 独立文件；
如果后续希望 markdown 样式也随 CDN 发布（目前不在 `exports` 里），再评估 C。

## 4. 具体改动清单（待执行）

> 以下只是清单，本次不修改任何 `styles/` 文件。

### 4.1 主题联动（P0）

1. 在 `styles/base/docs.scss` 增加 `.markdown-body` 变量映射块：

   ```scss
   .markdown-body {
     --fgColor-default: var(--color-gray-900);
     --fgColor-muted: var(--color-gray-500);
     --fgColor-accent: var(--theme-brand);
     --bgColor-default: var(--bg-white);
     --bgColor-muted: var(--bg-gray-50);
     --borderColor-default: var(--border-color-200);
     --borderColor-muted: var(--border-color-100);
   }
   ```

2. 在 `.dark` / `.light` 作用域下覆盖必要的 token（至少 `--fgColor-default`、`--bgColor-default`、
   `--bgColor-muted`、`--borderColor-*`）。

### 4.2 覆盖补齐（P1）

3. 补 `h5` / `h6`、`a`（品牌色 + hover）、`ul/ol/li`、`hr`、`img`、`kbd`、`details/summary`、
   `footnotes`、`task-list`、`strong/em/del/mark`。
4. 表格恢复横向滚动：去掉 `width: 100%`，改为 `display: block; width: max-content;
   max-width: 100%; overflow: auto`，或用 `overflow-x: auto` 包裹容器。
5. 代码块背景改用变量（`--bgColor-muted`），按主题切换；保留等宽字体与 0.875rem 字号。
6. 若升级 5.9.0，补 `markdown-alert` 五种类型的左侧色条与标题色。

### 4.3 版本与工程（P2）

7. 升级 `assets/markdown.min.css` 到 5.9.0（或改用未压缩的 light/dark 文件）。
8. 在 `index.html` 引用处加注释，说明"必须在 `funxdocs.css` 之前加载"。
9. 在 `docs/dev/view.md` 记录 markdown 样式的来源与覆盖约定。
10. 发布说明：`markdown.min.css` 不在 `dytes.json` exports 中，部署站点时需要单独带上。

## 5. 验收标准

- [x] 切换站点 light/dark，正文、表格、代码块、链接颜色同步变化
- [x] 长表格出现横向滚动条，不再被压缩换行
- [x] 代码块在两种主题下文字对比度 ≥ 4.5:1
- [x] 任务列表、脚注、折叠块、`markdown-alert` 显示正常
- [x] `/guide`、`/ele`、`/comps`、`/themes` 现有文档页无视觉回归
- [x] 移动端窄屏下表格与代码块可横向滚动，不撑破容器

## 6. 验收与修复记录（2026-12-08）

### 验收数据

| 项 | 实测 |
| --- | --- |
| 表格横向滚动 | 容器 240px，内容 393px，`scrollWidth > clientWidth`，`overflow-x: auto` |
| 窄屏（375px） | 表格与代码块均可横向滚动，标题字号正常 |
| 主题联动 | dark 下 `--fm-fg-body` `#6E7371 → #D7E0DE`、`--fm-bg-subtle` `#F8F8F8 → #161c1a` |
| 链接颜色 | `rgb(0, 189, 129)`（`--theme-brand`） |
| 代码块 | 背景 `#0f172a` / `#0a0e14`，文字 `#e5e7eb`，对比度约 14:1 |
| 任务列表 / 脚注 / 折叠 / alert | 均正常渲染，alert 左色条为对应语义色 |

### 本次修复：标题字号被站点样式覆盖

**现象**：`h1–h6` 实际渲染为 48 / 36 / 30 / 24 / 20 / 18px，
而 funxmark 设计值是 36 / 24 / 20 / 16 / 14 / 13.6px。

**根因**：`funxdocs.css` 里存在 `.light h1..h6` / `.dark h1..h6` 规则，
选择器优先级 `(0,1,1)` 与 `.markdown-body h1..h6` **完全相同**，
而 `funxdocs.css` 加载在 `funxmark.css` 之后，因此覆盖了 Markdown 字号。

**修复**：标题字号规则改为 `html .markdown-body h1..h6`（优先级 `(0,1,2)`），
同时修正脚本误改的 h6 分组规则。修复后实测：

```
h1 36px / h2 24px / h3 20px / h4 16px / h5 14px / h6 13.6px
```

**回归确认**：`/guide`、`/ele`、`/comps`、`/themes` 通过真实点击导航均正常，
SPA 内部导航无 404（此前 eval 用 `pushState` 模拟导航出现的 `Not found` 属模拟假象）。
