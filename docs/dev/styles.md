# 样式库架构与改进建议

## 1. 定位

本仓库只维护独立的 CSS 样式库，不包含业务页面、组件模板和图标字体源文件：

| 产物 | 定位 |
| --- | --- |
| `funxui.css` | 最基础的 UI 组件样式（button、input、token 等） |
| `funxchat.css` | chat 类型模板专用样式 |
| `funxdocs.css` | 文档网站专用：布局与 markdown 排版 |

图标字体由独立的 `funxdata/icons` web 包提供。

## 2. 当前结构

```text
styles/
├── light.scss / dark.scss # 兼容入口，指向 themes/
├── themes/                # light、dark、chat-app、chat-legacy 等 SCSS
├── base/                  # color/fonts/docs、mixins、theme、layout-*、animation-*（SCSS）
├── element/               # button、icon、text、images（SCSS）
├── components/            # input、card、dialog、tabs 等复合组件（SCSS）
├── funxui.scss            # 基础组件 + 亮/暗主题入口
├── funxchat.scss          # 对话类布局入口
└── funxdocs.scss          # 文档站布局入口
assets/                  # 发布产物
src/                     # 文档站运行代码
docs/                    # 文档
```

当前构建关系：

- `styles/funxui.scss`（base + element + components）→ `assets/funxui.css`
  （`deno task build:funxui`）
- `styles/funxdocs.scss` → Sass + PostCSS → `assets/funxdocs.css`
- `styles/funxchat.scss` → `styles/themes/chat-app` + `chat-legacy` → PostCSS → `assets/funxchat.css`
- 组件样式源统一为 SCSS，由开发服务器按模块实时编译（`deno task dev`），不再预生成单组件产物
- `styles/funxmark.scss` → Sass + PostCSS → `assets/funxmark.css`（Markdown 渲染样式，可单独引入）
- `index.html` 当前引用 `assets/funxmark.css` + `assets/funxui.css` + `assets/funxdocs.css`

开发辅助：

- `src/build.ts` + `src/tools/`：通用样式构建（Sass 编译、PostCSS 处理、压缩）
- `developer.html` + `src/developer/`：`@funxdata/template` 的逐模板样式测试页

## 3. 对你提出的 6 点建议

### 3.1 `styles` 作为主要样式框架代码

赞同。建议让 `styles/` 成为唯一的样式源目录，`assets/` 只放构建产物，不再手写或长期保留未追溯到源码的 CSS。

### 3.2 template 样式放置

模板样式不再单独建 `styles/tpl/` 子目录，统一放到 `styles/themes/` 下，
并保持扁平文件命名，例如：

- `styles/themes/chat-app.scss`
- `styles/themes/chat-legacy.scss`

每个模板的样式入口直接放在 `styles/themes/`，不再出现更深的目录层级。

### 3.3 移除历史个人主题

已执行：

- 删除 `styles/liuwenhao/`
- 删除 `styles/lizhixian/`
- 删除 `styles/djh/`
- 删除只包含历史主题引用的 `styles/style.css`
- 更新 `docs/ele/color.md` 的历史主题说明

`styles/` 下现在只保留主线主题（`light/`、`dark/`）、chat 模板样式和文档站入口。

### 3.4 light / dark 主题目录

赞同。建议统一为：

```text
styles/themes/
├── light.scss      # 浅色主题变量与基础规则（mixin theme）
├── dark.scss       # 深色主题变量与基础规则（mixin theme）
├── chat-app.scss   # chat 模板主题令牌与工具类
└── chat-legacy.scss
```

主题文件只覆盖变量（颜色、字号、圆角等）与少量基础规则，不要在主题文件里复制组件结构样式。
主题切换建议继续使用根节点 class（`.light` / `.dark`），未来可考虑
`[data-theme="light"]` 以便和产品项目统一。

### 3.5 index.html 只引用 funxui.css

方向可行，但需要先补齐构建入口。建议：

```text
styles/
├── funxui.scss    # 基础 UI 组件入口
├── funxchat.scss  # chat 模板入口
└── funxdocs.scss  # 文档站入口
```

`styles/funxui.scss` 通过 `@use` 引用 `styles` 下的 base、element、components；
构建后输出 `assets/funxui.css`。`index.html` 只引用 `assets/funxui.css` 需要满足一个前提：
**文档站需要的 markdown/布局样式必须已经包含在 funxui 入口里**。

更推荐的做法是：

- 业务项目：只引 `funxui.css`
- 文档站：引 `funxui.css` + `funxdocs.css`
- 或者额外提供 `styles/funxui-docs.scss`，内部 `@use` 两者，`index.html` 只引它

不建议把 `funxdocs.css` 的文档布局直接混进业务用的 `funxui.css`，否则业务页面会带上不需要的样式。

### 3.6 移除 tailwindcss（已完成）

2026-12-07 已完成移除：

- 文档站布局改为 `.doc-*` 原生类（`styles/base/docs.scss`）；
- chat 模板工具类改为 `.chat-*` 原生类（`styles/themes/chat-app.scss`）；
- `styles/` 中不再有 `@import "tailwindcss"`、`@source`、`@theme`；
- `deno.json` 已移除 `tailwindcss` 依赖；
- 构建链改为 Sass + PostCSS（postcss-import + autoprefixer + cssnano）。

独立产品项目仍然可以自行使用 Tailwind，只是样式库本身不再依赖它。

## 4. 额外改进建议

1. **入口与产物分离**：`styles/funxui.scss`、`styles/funxchat.scss`、`styles/funxdocs.scss` 作为源入口，`assets/*.css` 由 `deno task build` 生成，禁止手改产物。
2. **建立命名规范**：样式库产物使用 `funxui` / `funxchat` / `funxdocs`；组件 class 使用 `vg-*`、`tpl-*`；避免 `containers` 这类通用名与组件库冲突（文档站已改为 `doc-shell`）。
3. **每个 tpl 提供 class 契约**：和 `@funxdata/template` 的 `docs/style-binding.md` 对齐，明确 template 只输出 class、样式库负责实现。
4. **增加构建校验**：
   - CSS 语法和 lint（stylelint）；
   - 产物体积报告；
   - SHA-256、MIME、CDN 可访问性校验（发布流程已有基础）。
5. **视觉回归测试**：用 Playwright 对文档站和关键组件截图对比，避免布局/主题改动无人发现。
6. **版本策略**：新增入口或文件用 minor；重命名/删除 class 或产物用 major，或至少保留一个版本的兼容别名（例如 `chat.css` → `funxchat.css`）。
7. **主题变量收敛**：历史个人主题已全部移除，主题文件只保留 `light.scss`、`dark.scss` 两套。
8. **按需发布**：业务产物不要包含文档站样式；`funxdocs.css` 只发布给文档站使用。
9. **构建工具锁定**：PostCSS 依赖（`postcss`、`postcss-import`、`autoprefixer`、`cssnano`）版本记录在 `deno.json`，避免工具链漂移导致产物变化。
10. **浏览器基线**：明确 Chrome/Edge 100+、Safari 15.4+，继续使用 `color-mix()`、`clamp()` 等现代 CSS，并在文档中记录降级策略。

## 5. 迁移顺序（均已完成）

1. 清理历史目录（`liuwenhao/`、`lizhixian/`、`djh/`）。
2. 建立 `styles/funxui.scss` 等根目录入口，以及 `styles/themes/`、`styles/element/`、`styles/base/` 目录。
3. 文档站布局类改为原生 `.doc-*`，chat 模板工具类改为 `.chat-*`。
4. 移除 `styles` 中的 Tailwind 指令与 `deno.json` 依赖，重新生成 `funxui.css` / `funxchat.css` / `funxdocs.css`。
5. 调整 `index.html` 的引用，发布新版本并验证。
