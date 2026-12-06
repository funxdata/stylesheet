# stylesheet 开发框架评审与 vango-ui 对比

## 1. 目标

`stylesheet` 仓库用于维护独立 CSS 样式库。本文梳理它当前的开发框架，并结合
`D:\codes\gitee\ui\vango-ui`（Less + Rollup 的旧组件样式库）提出可选的优化方向，
供决定后再执行。

本文只给方案，不直接改构建链。

## 2. vango-ui 现状

### 2.1 技术栈

- Less 4 + Rollup 4 + PostCSS（autoprefixer / cssnano）
- 版本号来自 `package.json`
- 发布脚本 `public.sh` 使用 `upx sync ./public/` 上传又拍云
- 没有 lint、测试、视觉回归

### 2.2 目录与规模

```text
vango-ui/
├── components/      # 组件样式：element / form / data / feedback / layout / nav / animation / mixins
├── styles/          # 页面级主题与另一套组件样式
│   ├── module/      # base / element / form / frame / nav / card / data ...
│   ├── app/ design/ h5/ templa/ web/ extensions/
│   └── app.less design.less web.less ...
├── project/         # 产品页面入口：manage / login / icons / showroom ...
├── src/
├── rollup.config.js
└── package.json
```

规模约 34,877 行 Less：71 个组件文件、141 个 `styles` 文件、94 个 `project` 文件。

### 2.3 构建与发布

`rollup.config.js` 里硬编码多个入口：

```js
"css-manage": "./project/manage/_manage.less"
"css-piksel": "./components/_base.less"
```

构建输出 `public/css-manage<version>.css`、`public/css-piksel<version>.css`，
再由 `upx sync` 上传。入口是否启用需要改配置文件并注释/取消注释。

### 2.4 可借鉴的点

- 组件按类别分目录（element / form / data / feedback / layout / nav / animation / mixins）
- 有 mixins 和变量层，组件样式复用度较高
- 页面/产品样式（`project/`）与基础组件样式（`components/`）有明确分层意识
- `_base.less` 作为组件总入口，`_default.less` / `_manage.less` / `_design.less` 按场景组合

### 2.5 主要问题

- **双源组件**：`components/` 与 `styles/module/` 各有一套组件样式，入口不同，容易出现重复和版本漂移。
- **多入口硬编码**：`rollup.config.js` 里维护多个入口，启用/停用靠注释，缺少统一入口清单。
- **入口内大量注释代码**：例如 `_manage.less` 中大量被注释的 `@import`，维护成本高。
- **主题是编译期变量**：Less 变量生成 CSS 变量，但 light/dark 仍混在 `theme.less` 与页面样式里，切换依赖编译。
- **全局 reset/元素样式**：`_default.less` 引入 `reset.less`、`base/font`、`base/colors` 等，直接叠加到业务页面容易产生冲突。
- **发布链老旧**：`upx sync` + `static.funxdata.com`，缺少 MIME/缓存/完整性校验。
- **缺少质量保障**：没有 stylelint、构建产物检查、视觉回归。

## 3. stylesheet 现状

### 3.1 技术栈

- Deno 2 + dytes（发布到 `packages.funxdata.com`）
- Tailwind 4（`styles/styles.css`、`styles/chat/app.css` 以及文档站构建）
- 文档站：`src/` + `@funxdata/pages` + `@funxdata/template`
- 发布流程：tag → GitHub Actions → dytes publish → REST 修正 MIME → CDN 校验

### 3.2 目录

```text
stylesheet/
├── styles/
│   ├── styles.css       # 文档站入口（Tailwind + light/dark）
│   ├── light.css / dark.css
│   ├── light/ dark/     # 主题变量与基础样式
│   └── chat/            # chat 模板样式源
├── assets/              # funxui.css / funxdocs.css / funxchat.css 等产物
├── src/                 # 文档站运行代码
├── docs/                # 文档
├── dytes.json
└── deno.json
```

历史个人主题（`djh/`、`liuwenhao/`、`lizhixian/`）已移除。

### 3.3 优点

- 主题用 CSS 变量 + `.light` / `.dark`，比 Less 编译期变量更适合运行时切换
- 发布链完整：dytes + CDN + MIME 修正 + SHA/HTTP 校验
- 文档站与样式库在同一个仓库，改动可以立即预览
- 产物按用途拆分：`funxui` / `funxchat` / `funxdocs`

### 3.4 问题

- **`funxui.css` 缺可追溯的源入口**：当前是独立产物，无法从 `styles/` 直接构建出同样的结果。
- **`styles/` 结构不完整**：缺组件分层（element/form/data/...）和 tpl 目录，主要只有主题与 chat。
- **Tailwind 深度耦合**：`styles/styles.css`、`styles/chat/app.css`、`funxdocs` 构建都依赖 Tailwind；文档站布局也依赖 Tailwind 工具类。
- **文档站样式与业务样式边界**：`funxdocs.css` 已独立，但它仍依赖 Tailwind 生成的布局类。
- **缺少组件/模板契约**：每个 tpl 与 `@funxdata/template` 的 class 对应关系只在零散文档里。
- **质量保障不足**：没有 stylelint、产物体积报告、视觉回归。

## 4. 对比表

| 维度 | vango-ui | stylesheet |
| --- | --- | --- |
| 样式语言 | Less | CSS + Tailwind |
| 构建 | Rollup + PostCSS | Deno + Tailwind + dytes |
| 组件组织 | 按类别，但存在双源 | 尚未建立组件目录 |
| 页面/模板 | `project/` 产品入口 | 只有 `chat/`，缺 tpl 目录 |
| 主题 | Less 变量 + CSS 变量混用 | CSS 变量 + light/dark |
| 发布 | `upx sync` | dytes + CDN + 校验 |
| 质量 | 无 lint/test | 有发布校验，无 CSS lint/视觉回归 |
| 可维护性 | 入口多、注释代码多 | 结构简单，但缺组件层和构建入口 |

## 5. 建议的目录结构

把 stylesheet 建成“组件 + 模板 + 主题 + 入口”四层：

```text
styles/
├── tokens/                 # 颜色、字号、间距、圆角等变量
├── base/                   # reset、字体、基础元素
├── components/
│   ├── element/            # button、icon、text、image
│   ├── form/               # input、select、checkbox、table
│   ├── data/               # card、list、pagination
│   ├── feedback/           # dialog、message、loading
│   ├── layout/             # container、flex、grid
│   ├── nav/                # menu、tabs、breadcrumbs
│   └── animation/
├── tpl/
│   ├── app/
│   ├── material/
│   ├── project/
│   ├── workspace/
│   ├── setting/
│   ├── docs/
│   └── chat/
├── themes/
│   ├── light/
│   └── dark/
└── entries/
    ├── funxui.css          # 基础 UI 组件入口
    ├── funxchat.css        # chat 模板入口
    └── funxdocs.css        # 文档站入口
```

约定：

- `entries/*.css` 只做 `@import`，不写具体样式
- `tokens/`、`themes/` 只放变量
- `components/` 只放通用组件
- `tpl/<tpl>/` 只放该模板的结构样式，并提供 `README.md` class 契约
- 构建产物仍输出到 `assets/`，文件名保持不变

## 6. 构建链建议

### 6.1 统一入口

当前 `funxui.css` 没有源码入口。建议：

```css
/* styles/entries/funxui.css */
@import "../tokens/index.css";
@import "../base/index.css";
@import "../components/index.css";
@import "../themes/light/index.css";
@import "../themes/dark/index.css";
```

由 `deno task build` 输出 `assets/funxui.css`，并校验产物 hash/大小。

### 6.2 Tailwind 的去留

三个选项：

| 方案 | 做法 | 优点 | 风险 |
| --- | --- | --- | --- |
| A. 短期保留 | 继续用 Tailwind 作为构建工具，但源码入口统一 | 改动小 | 样式库仍依赖 Tailwind |
| B. 分阶段移除 | 新增原生 CSS 组件，文档站布局改成原生类，最后移除 Tailwind 指令 | 符合独立 CSS 库定位 | 需要手写布局/工具类 |
| C. 立即移除 | 直接删 Tailwind 依赖 | 最彻底 | 文档站/chat 样式会回归 |

推荐 B：先把 `funxdocs` 的布局类换成原生 `.doc-*`，再把 `styles/styles.css` 与
`styles/chat/app.css` 的 Tailwind 指令移除，最后删依赖。

### 6.3 与 vango-ui 的关系

| 方案 | 做法 | 适用 |
| --- | --- | --- |
| A. 迁移组件层 | 把 vango-ui 的 `components/` 按类别迁入 `styles/components/`，统一入口 | 想以 stylesheet 为主 |
| B. vango 继续作为组件源 | stylesheet 只做主题/打包/发布 | 短期最小改动，但双仓同步成本高 |
| C. 只迁需要的组件 | 先迁 button/input/table 等高频组件，tpl 单独维护 | 渐进式，风险最低 |

推荐 C：先迁高频组件和 tpl，再决定是否整体合并；同时清理 vango-ui 的
`styles/module` 与 `components` 双源问题。

## 7. 质量与发布建议

- 增加 stylelint 和格式检查
- 构建时输出产物体积、hash、入口依赖树
- 对文档站和关键组件做 Playwright 截图回归
- 发布流程继续使用 dytes + CDN + MIME 校验
- 版本策略：入口/文件新增用 minor；class 重命名/删除用 major 或保留兼容别名
- 明确浏览器基线（Chrome/Edge 100+、Safari 15.4+）

## 8. 分阶段迁移建议

1. 建立 `styles/entries/`、`styles/components/`、`styles/tpl/` 目录，产物文件名不变。
2. 迁移高频组件（button/input/table 等）和 chat tpl，补 class 契约。
3. 把 `funxdocs` 的布局类改为原生 CSS，移除文档站对 Tailwind 的运行时依赖。
4. 移除 `styles/styles.css`、`styles/chat/app.css` 中的 Tailwind 指令和 `deno.json` 依赖。
5. 重新生成 `funxui/funxchat/funxdocs`，做视觉回归和 CDN 校验。
6. 决定 vango-ui 是归档、只读组件源，还是整体并入 stylesheet。

## 9. 已确认的决策

1. vango-ui 的组件层迁入 stylesheet。
2. 采用 `components + tpl + themes + entries` 的目录结构。
3. 分阶段移除 Tailwind。
4. `funxui` 包含全部基础组件（element / components）以及亮色、暗色主题。
5. `funxdocs` 保持独立，面向文档网站布局。
6. `funxchat` 保持独立，面向对话类应用布局；后续每个 template 都可以有独立产物（如 `funxapp`、`funxworkspace` 等）。
7. 保留 `vg-*` 类名；重命名/删除类时保留一个版本的兼容别名。

实施顺序按第 8 节执行：先搭目录和入口，再迁组件与 tpl，最后移除 Tailwind。
