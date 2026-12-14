# 模板结构总览（structure）

本页梳理样式库与文档站共用的三类骨架，以及它们各自的类名、数据与样式落点：

1. **文档站框架**（`doc-*`）：本站顶部导航、左侧菜单、右侧内容区；
2. **整页模板应用壳**（`tpl-app*` / `tpl-shell*`）：业务整页模板的外层骨架；
3. **文档框架数据契约**（Doc / HeaderDoc / AsideDoc / AsideManage）：`fxtag` 取数与旧 `fx-pages` 组件库的数据结构。

「模板结构」分组下的 Doc、HeaderDoc、AsideDoc、AsideManage 四页保留了旧组件库的
字段表与调用示例；本页则对照当前真实的样式实现（`src/html/*`、`styles/base/docs.scss`、
`styles/components/tpl-shell.scss`）说明结构如何落地。

---

## 1. 分层与落点

| 层 | 类名前缀 | 源码 | 产物 |
| --- | --- | --- | --- |
| 文档站框架 | `doc-*` | `styles/base/docs.scss` + `src/html/*` | `funxdocs.css` |
| 整页应用壳 | `tpl-app*`、`tpl-shell*` | `styles/components/tpl-shell.scss` | `funxui.css` |
| 页面骨架 | `tpl-page*`、`tpl-tabs*`、`tpl-breadcrumbs*` | `styles/components/tpl-page.scss` | `funxui.css` |
| 会话布局 | `tpl-chat-*`、`tpl-thread-*` | `styles/components/chat.scss` | `funxchat.css` |
| Markdown 正文 | `markdown-body` | `styles/funxmark.scss` | `funxmark.css`（可独立引入） |

层级关系：

```text
文档站（本次文档自身）
doc-shell
├─ doc-header（固定顶栏）
└─ doc-main > doc-content > markdown-body（正文 / 组件预览）

业务整页（@funxdata/template 输出）
tpl-app
├─ tpl-app-aside（左侧导航）
└─ tpl-app-main
   └─ tpl-page（material / workspace / setting / project / dashboard / detail / result / exception）
      ├─ tpl-page-header
      ├─ tpl-page-toolbar
      └─ tpl-page-body > tpl-page-section > tpl-grid / tpl-setting-list / ...

Chat 页面（独立整页）
tpl-chat-thread
├─ tpl-chat-thread-list（会话列表）
└─ section
   ├─ tpl-chat-thread-header
   ├─ 消息滚动区（tpl-chat-welcome / tpl-chat-message*）
   └─ tpl-chat-composer
```

---

## 2. 文档站框架（`doc-*`）

### 2.1 结构树

```text
doc-shell
├─ doc-header
│  └─ doc-header-inner
│     └─ doc-header-bar
│        ├─ doc-brand（img + doc-brand-badge）
│        └─ doc-header-right
│           ├─ nav.doc-nav（a.nav-li，data-nav 用于高亮）
│           └─ doc-actions（doc-icon-link + label.doc-switch）
├─ aside.doc-aside
│  └─ doc-aside-groups
│     └─ details.doc-aside-group
│        ├─ summary.doc-aside-group-title
│        └─ ul.doc-aside-list > li > a.doc-aside-link
└─ main.doc-main
   └─ doc-content
      └─ markdown-body#markdown-doc-body
```

### 2.2 类名与职责

| 类名 | 职责 | 实现位置 |
| --- | --- | --- |
| `doc-shell` | 文档站外层，固定顶栏高度下的左右分栏 | `src/html/aside.ts`、`styles/base/docs.scss` |
| `doc-header` / `doc-header-inner` / `doc-header-bar` | 顶栏、居中的内容容器、左右布局 | `src/html/header.ts` |
| `doc-brand` / `doc-brand-badge` | 品牌链接与角标 | `src/html/header.ts` |
| `doc-nav` / `nav-li` | 一级导航，选中项加 `.select` / `aria-current="page"` | `src/app.ts` 的 `updateNavActive` |
| `doc-switch` / `doc-switch-track` / `doc-switch-thumb` | 明暗主题开关（复选框 + 轨道 + 滑块） | `src/html/header.ts`、`docs.scss` |
| `doc-aside` / `doc-aside-groups` | 左侧菜单与分组容器 | `src/html/aside.ts` |
| `doc-aside-group` / `doc-aside-group-title` | 可折叠分组（`details` / `summary`） | `src/html/aside.ts` |
| `doc-aside-list` / `doc-aside-link` | 分组内菜单列表与链接 | `src/html/aside.ts` |
| `doc-main` / `doc-content` | 右侧主内容区（最大宽度约束 + 滚动） | `src/html/docmain.ts` |
| `markdown-body` | Markdown 正文容器（由 `funxmark.css` 接管排版） | `src/html/docmain.ts` |
| `doc-preview` / `doc-preview-stage` | Markdown 中 HTML 示例的自动预览容器；浮层组件加 `-stage` | `src/rout/ui_route.ts` |
| `theme-preview*` / `tpl-preview*` | 整页模板与 Chat 预览页的全屏工具栏与舞台 | `styles/base/docs.scss`、`src/rout/theme_preview.ts` |

### 2.3 渲染链路

```text
路由（/guide、/ele、/comps、/themes、/icons）
  -> src/rout/{guide,ele,comps,themes}.ts 初始化侧栏与 docmain 骨架
  -> src/rout/ui_route.ts 的 load_ui_pages(path)
     ├─ /themes/tpl-*  -> renderTplPreview（整页模板预览）
     ├─ /themes/chat-* -> renderChatPreview（Chat 场景预览）
     └─ 其它            -> load_md(path) -> marked.parse -> withHtmlPreviews -> 注入容器
```

- `load_md`（`src/cloudapi/loadfile.ts`）以 `./docs/` 为根读取 `<path>.md`；
  `/guide/home` 特例读取仓库根目录 `README.md`。
- 导航数据来自 `src/cloudapi/{guide,ele,comps,themes}_data.ts`，结构为：
  `{ name, haschild, item: [{ name, title, rout, haschild }] }`。
- `withHtmlPreviews` 会把 Markdown 里的 ` ```html ` 代码块同步渲染为可视化预览；
  含 `<link>` / `<script>` / `<style>` / `<body>` 等标签的片段会跳过预览，
  含全屏浮层类（`OVERLAY_CLASSES`）的预览会改用 `.doc-preview-stage` 限高展示。

### 2.4 文档框架的数据契约

Doc、HeaderDoc、AsideDoc、AsideManage 四页的 `fxtag` 是旧 `fx-pages` 组件库的数据契约，
当前文档站自身用 `src/html/*.ts` 的静态模板渲染；两套并存，字段语义一致：

| 组件 | 根节点 `fxtag` | 关键字段 | 说明页 |
| --- | --- | --- | --- |
| Doc | `document` / `main` | 框架容器与主内容 | [Doc 文档框架](/themes/doc) |
| HeaderDoc | `header` / `logo` / `logoNav` / `navItem` / `switch` | `logoUrl`、`logoTile`、`dataNav[].title`、`switchType`、`navItemType` | [HeaderDoc 页头](/themes/headerDoc) |
| AsideDoc | `aside` / `asideIntroduce` / `asideUsage` / `menusItem` | `iconName`、`text`、`title`、`fxtag`、`select` | [AsideDoc 菜单](/themes/asideDoc) |
| AsideManage | `aside` / `logo` / `aside_tab` / `aside_tab_project` / `asideAvatar` | `logoUrl`、`menuItems[].iconName / text / select` | [AsideManage 菜单](/themes/asideManage) |

---

## 3. 整页模板应用壳

### 3.1 `app_tpl`：应用壳（实际页面模板使用）

`app_tpl` 由 `@funxdata/template/uitpl` 输出，只有一层壳：

```text
tpl-app
├─ aside.tpl-app-aside
│  ├─ div.tpl-aside-logo > a > img
│  ├─ nav.tpl-aside-menus > a.tpl-aside-item（is-active）
│  │  ├─ i.vg-icon.tpl-aside-item-icon
│  │  └─ span.tpl-aside-item-title
│  ├─ div.tpl-aside-extra（可选插槽）
│  └─ div.tpl-aside-footer（用户头像 / 插槽）
└─ main.tpl-app-main
   └─ 页面模板（tpl-page / dashboard_tpl / detail_tpl / result_tpl ...）
```

数据结构（`AppShellData`）：

| 字段 | 说明 |
| --- | --- |
| `aside` | 侧栏数据：`brand`、`logo`、`home`、`items[]`（`title` / `href` / `icon` / `active`）、`user` |
| `page` | 已注册的页面模板名（如 `material_tpl`） |
| `pageData` | 传给页面模板的数据 |

### 3.2 `tpl-shell`：三栏壳

`tpl-shell` 提供「可选左侧栏 + 主区 + 可选右侧栏」的通用三栏结构，窄屏下右侧栏隐藏：

```text
tpl-shell
├─ aside.tpl-shell-aside      （传入 asideTpl 时出现）
├─ main.tpl-shell-main
└─ aside.tpl-shell-panel      （传入 panelTpl 时出现）
```

| 类名 | 职责 | 落点 |
| --- | --- | --- |
| `tpl-shell` | 三栏 flex 容器 | `styles/components/tpl-shell.scss` |
| `tpl-shell-aside` | 左侧栏（固定宽度） | 同上 |
| `tpl-shell-main` | 主内容区（自适应） | 同上 |
| `tpl-shell-panel` | 右侧栏（可选，窄屏隐藏） | 同上 |
| `tpl-shell-header` | 会话/面板顶部固定头 | 同上、`chat.scss` |

`ShellData` 字段：`asideTpl` / `asideData`、`mainTpl` / `mainData`、`panelTpl` / `panelData`。

### 3.3 与页面模板、Chat 页面的关系

- 页面模板（`tpl-page`）放在 `tpl-app-main` 内；`dashboard_tpl`、`detail_tpl`、
  `result_tpl`、`exception_tpl` 目前直接使用 `vg-card` 等旧原子类组合，不经过 `tpl-page`。
- Chat 页面（`chattpl` / `tpl-chat-thread`）自带整页布局（会话列表 + 线程 + 输入区），
  不套 `tpl-app`，样式随 `funxchat.css` 单独发布。
- 文档站（`doc-*`）与业务模板（`tpl-*`）共享同一套主题变量，但不共享类名，
  修改其一不会影响另一侧。

### 3.4 侧栏交互与工具类约定

- 侧栏菜单选中态统一使用 `is-active`（`tpl-aside-item`）或 `select`（旧 `vg-*` 组件）。
- 通用工具类（`flex`、`gap-*`、`p-3`、`text-sm`、`w-100%` 等）位于
  `styles/base/layout-utilities.scss` 并进入 `funxui.css`，模板不需要额外工具类产物。
- 首屏主题在根节点挂 `.light` / `.dark`，覆盖 `--color-*` / `--bg-*` / `--border-color-*`，
  页头开关（`doc-switch`）只切换这两个 class。

---

## 4. 样式落点一览

| 模块 | 文件 | 产物 |
| --- | --- | --- |
| 文档站布局与预览 | `styles/base/docs.scss` | `funxdocs.css` |
| 文档站 DOM 模板 | `src/html/header.ts`、`aside.ts`、`docmain.ts` | — |
| 应用壳与三栏壳 | `styles/components/tpl-shell.scss` | `funxui.css` |
| 页面骨架 / 标签 / 面包屑 / 空态 | `styles/components/tpl-page.scss` | `funxui.css` |
| 页面模板与预览调度 | `src/rout/tpl_preview.ts`、`chat_preview.ts`、`ui_route.ts` | — |
| 模板类与旧类映射 | 见 [`docs/dev/tpl-mapping.md`](../dev/tpl-mapping.md) | — |

---

## 5. 相关文档

- 页面模板结构分析：[页面模板（templates）](/themes/templates)
- Chat 页面结构分析：[Chat 页面（chat）](/themes/chat)
- 类名落点表：[`docs/dev/tpl-mapping.md`](../dev/tpl-mapping.md)
- 样式架构：[`docs/dev/scss-architecture.md`](../dev/scss-architecture.md)
- 主题机制：[主题说明](/themes/home)
