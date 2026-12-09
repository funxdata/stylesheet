# 012 developer 模块覆盖与 template issue 流程

- 状态：已完成（developer 页面与代码已移除；template 0.1.16 已提供全部 19 个组件模板）
- 涉及：`styles/components/`、`styles/element/`、`src/styles.ts`、`skills/no-inline-template.md`（`src/developer/`、`developer.html`、`view.html` 已移除）
- 关联：`@funxdata/template`（<https://github.com/funxdata/template>）
- 进度：2026-12-09 `@funxdata/template@0.1.16` 发布，19 个组件模板可用；
  本仓库完成模板 class 契约与样式/文档对齐，明细见
  [`issues/012-template-issue-清单.md`](./012-template-issue-清单.md)

## 背景

`deno task view` 启动开发服务器，样式按 `src/styles.ts` 的加载项实时编译（`src/dev.ts`）。
目前模块清单只覆盖了一部分组件；同时按 `skills/no-inline-template.md` 的规范，`src/` 内不应手写模板结构，
developer 的示例结构应来自 `@funxdata/template`，缺失时向 template 仓库提 issue。

## 现状

### 已覆盖（21 个模块）

手写示例（存量，待迁移到 template）：`button`、`text`、`input`、`textarea`、`checkbox`、
`switch`、`radio`、`table`、`card`、`breadcrumbs`、`tabs`、`grid`、`type`、`loading`、
`swiper`（别名 slider）、`nav`

已改用 `@funxdata/template` 模板渲染（2026-12-07）：

| 模块 | 模板 |
| --- | --- |
| searchs | `tpl_search` |
| paginations | `pagination` |
| dialog | `tpl_dialog_alert` |
| upload | `tpl_upload_row` |
| aside | `tpl_app_aside` |

实现方式：`DeveloperModule` 支持 `template` + `data` 字段，`showModule` 用
`TplToHtml.renderString(template, data)` 渲染，不再手写结构。

### 未覆盖（历史记录，已由 template 0.1.16 解决）

`styles/components/` 中缺少模块的组件（17 个）：

```
accordion  avatar     drawer     dropdown   footer     frame-manager
header     label      main       menus      message    model3d
module     open-folder  progress  tooltip   video
```

`styles/element/` 中缺少模块的元素（2 个）：

```
icon  images
```

这些组件当时在 `@funxdata/template` 中暂无直接对应的模板；`0.1.16` 已于 2026-12-09
补齐全部 19 个模板（`tpl_accordion`、`tpl_avatar`、`tpl_drawer`、`tpl_dropdown`、
`tpl_footer`、`tpl_frame_manager`、`tpl_header`、`tpl_label`、`tpl_main`、`tpl_menus`、
`tpl_message`、`tpl_model3d`、`tpl_module_steps`、`tpl_open_folder`、`tpl_progress`、
`tpl_tooltip`、`tpl_video`、`tpl_icon`、`tpl_image_preview`），本仓库样式与文档已完成对齐。

**2026-12 进度**：

- `styles/` 源码：19 个组件中 13 个已补齐样式（footer、frame-manager、label、model3d、
  module、main、drawer、accordion、message、open-folder、menus、tooltip、icon）；
  其余 6 个（avatar、dropdown、header、progress、video、images）原本已足够完整。
- 文档：19 个组件全部补齐（`docs/comps`、`docs/ele`）。
- developer 页面与 `src/developer/` 已移除，调试统一走 `index.html` + `src/styles.ts`；
  template 结构 issue 已提交（[#2–#20](https://github.com/funxdata/template/issues)），
  模板发布后按需在 `src/` 中对接。

逐项的组件、样式源、class 契约与建议模板名见
[`issues/012-template-issue-清单.md`](./012-template-issue-清单.md)。

### 现有示例的问题

- ~~`src/developer/modules.ts` 的 `html` 字段是手写结构~~（该文件已随 developer 代码移除）。
- 依赖父级布局的组件（`aside`、`header`、`main`、`footer`、`frame-manager`）需要最小容器示例，否则单独加载看不出效果。
- 命名需要对齐：`swiper.scss` 对应 “slider” 语义，已在 `description` 注明别名；其它组件如有别名同样处理。

## 参考框架

补模板契约时参考三家框架（逐项对应见
[`issues/012-template-issue-清单.md`](./012-template-issue-清单.md) 的「参考框架对照」）：

| 框架 | 借什么 | 文档 |
| --- | --- | --- |
| Pico CSS | 语义化结构（`details/summary`、`dialog`、`header/main/footer`）、原生表单控件、CSS 变量主题 | <https://picocss.com/docs> |
| Pure CSS | grid、menus（含下拉）、forms、tables 的最小 class 契约 | <https://purecss.io/> |
| Bootstrap | accordion / dropdown / offcanvas / modal / toast / navbar 的完整 class 与 `aria-*` 状态 | <https://getbootstrap.com/docs/5.3/components/> |

三家一致的结构约定（提 issue 时按此写）：

1. **三段式**：容器（定位/遮罩）+ 触发（按钮/输入）+ 内容（面板/列表）；
2. **状态双表达**：class（`select` / `disabled`）+ `aria-*`（`aria-expanded` / `aria-current` / `aria-selected` / `aria-disabled`）；
3. **语义标签优先**：能用 `<details>`、`<dialog>`、`<nav>` 表达的结构，不额外造 class；
4. **主题只覆盖变量**，不改结构。

## 目标

1. ~~`styles/components/` 与 `styles/element/` 的每个条目都有对应模块入口。~~（已调整：developer 页面与 `src/developer/` 已移除，调试统一走 `index.html` + `src/styles.ts`）
2. 每个模块只加载自身 `.scss`，示例结构来自 `@funxdata/template`（符合 skills 规范）。
3. 调试中发现属于 template 库的问题时，能一键提交 issue，并在本地留痕避免重复。
4. 模板类页面（chat 等）在 view 中按需加载样式：`/view.html?tpl=chat` 已支持，其它模板按同一模式扩展。

## 建议方案

### 1. 补齐模块（按 template 模板实现）

- 先梳理 `@funxdata/template` 已提供的模板（`uicomps` / `uiele` / `uitpl`），列出可覆盖的组件。
- 有模板的：`modules.ts` 中用 `TplToHtml.renderString(...)` 渲染，不再手写 `html`。
- 没有模板的：按 skills 规范向 template 仓库提 issue（结构、class 契约、插槽），在 template 提供前不新增手写结构。
- 依赖父级布局的组件提供最小 `.dev-frame` 容器（容器结构同样来自 template 或已有页面模板）。

### 2. 存量示例迁移

- 现有 16 个模块的手写 `html` 逐步替换为 template 渲染，替换一个在提交说明里注明对应模板。
- 迁移完成的模块从「存量」清单移除，全部完成后删除本 issue 的这部分说明。

### 3. 反馈流程

- developer 页面顶部已有「反馈模板问题」入口：跳转
  `https://github.com/funxdata/template/issues/new`，预填当前模块名与样式入口。
- 提交后可在本仓库 `issues/` 记录一条 `NNN-template-<模块>.md`（模块、现象、template issue 链接），
  已完成的记录按约定删除，避免堆积。

### 4. 调试方式

- 组件级调试：调整 `src/styles.ts` 的 `entries`，只加载对应 `styles/**/*.scss`。
- 页面模板级调试：`/index.html?tpl=<模板>` 按需追加对应模板样式（chat 已接入）。

## 验收

| 项 | 状态 |
| --- | --- |
| `styles/` 每个条目有样式源 | ✅ 19/19（13 个本次补齐，6 个原本完整） |
| 文档覆盖 | ✅ 19/19（`docs/comps`、`docs/ele`） |
| 依赖版本 | ✅ `@funxdata/template@^0.1.16` |
| developer 模块入口 | — 已移除 developer 页面，改由文档站直接展示模板结构 |
| 新增模块示例来自 template | ✅ template 0.1.16 提供 19 个模板，文档示例结构已对齐 |
| 模板结构 issue 提交 | ✅ 19/19（[#2–#20](https://github.com/funxdata/template/issues)，链接见清单） |
| 反馈入口（预填标题/正文） | ✅ 已有 |
| `view.html?tpl=<模板>` 按需加载 | ✅ chat 已接入 |
