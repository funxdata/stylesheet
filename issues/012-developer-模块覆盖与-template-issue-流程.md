# 012 developer 模块覆盖与 template issue 流程

- 状态：进行中
- 涉及：`src/developer/modules.ts`、`src/developer.ts`、`developer.html`、`styles/components/`、`styles/element/`、`skills/no-inline-template.md`
- 关联：`@funxdata/template`（<https://github.com/funxdata/template>）

## 背景

`deno task dev` 用于按模块调试样式：打开哪个组件就只加载哪个 `styles/**/*.scss`（`src/dev.ts` 实时编译）。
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

### 未覆盖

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

这些组件在 `@funxdata/template` 中暂无直接对应的模板，需要先向 template 仓库提
issue（结构、class 契约、插槽），模板发布后再补模块。

逐项的组件、样式源、class 契约与建议模板名见
[`issues/012-template-issue-清单.md`](./012-template-issue-清单.md)。

### 现有示例的问题

- `src/developer/modules.ts` 的 `html` 字段是手写结构，属于 `skills/no-inline-template.md` 的存量待迁移；
  新增模块不应继续手写，应改为渲染 `@funxdata/template` 的模板。
- 依赖父级布局的组件（`aside`、`header`、`main`、`footer`、`frame-manager`）需要最小容器示例，否则单独加载看不出效果。
- 命名需要对齐：`swiper.scss` 对应 “slider” 语义，已在 `description` 注明别名；其它组件如有别名同样处理。

## 目标

1. `styles/components/` 与 `styles/element/` 的每个条目都有对应模块入口。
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

### 4. 与 view 的配合

- 组件级调试走 `developer.html`（逐模块，按需加载 scss）。
- 页面模板级调试走 `view.html?tpl=<模板>`，按需追加对应模板样式（chat 已接入，其它模板在 `view.html` 的映射表扩展）。

## 验收

- `styles/components/` 与 `styles/element/` 每个条目都能在 developer 页面找到入口。
- 新增模块的示例结构来自 template，`src/` 内不再新增手写模板（skills 规范）。
- 任意模块点击后只加载自身 scss，示例能正确渲染。
- 反馈入口能打开 template 新建 issue 页并预填标题与正文。
- `view.html?tpl=<模板>` 能按需加载对应模板样式。
