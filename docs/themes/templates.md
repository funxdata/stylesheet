# 页面模板（templates）

本页是整页模板的总览入口。每个模板都有独立的整页预览，用
[`@funxdata/template`](https://github.com/funxdata/template) 的真实模板渲染，
配合本仓库的 `tpl-*` 语义类，用来查看整体样式效果（不再把文档页拼进画布）。

## 预览入口

| 页面 | 路由 | 覆盖的模块 |
| --- | --- | --- |
| Material 素材管理 | `/themes/tpl-material` | `tpl-app` 骨架、页头、工具条、搜索、标签页、卡片网格、新建卡 |
| Workspace 工作区 | `/themes/tpl-workspace` | 页头、标签页、面包屑、设计文件卡片网格 |
| Setting 设置 | `/themes/tpl-setting` | 页头、标签页、设置列表、分组设置、输入框 |
| Project 项目列表 | `/themes/tpl-project` | 页头、工具条、新建卡、项目卡 |
| Dashboard 工作台 | `/themes/tpl-dashboard` | 欢迎区、指标卡（`vg-statistic`）、快捷操作、最近活动 |
| Detail 详情页 | `/themes/tpl-detail` | 页头操作 + 描述字段列表（旧 `vg-card`） |
| Result 结果页 | `/themes/tpl-result` | 操作结果 + 后续操作 |
| Exception 异常页 | `/themes/tpl-exception` | 403 / 404 / 500 状态页 |

预览页顶部工具栏可以：

- 返回本总览（「← 页面模板」）；
- 用下拉框在同一组模板之间切换；
- 切换浅色 / 深色主题，观察 `tpl-*` 在两种主题下的配色。

## 类名与落点

`tpl-*` 语义类与对应文件见 [`docs/dev/tpl-mapping.md`](../dev/tpl-mapping.md)：

| 模块 | 文件 | 产物 |
| --- | --- | --- |
| 骨架（`tpl-app*`、`tpl-shell*`、`tpl-aside-*`） | `styles/components/tpl-shell.scss` | `funxui.css` |
| 页面（`tpl-page*`、`tpl-tabs*`、`tpl-breadcrumbs*`、`tpl-empty*`） | `styles/components/tpl-page.scss` | `funxui.css` |
| 卡片（`tpl-card*`、`tpl-grid`、`tpl-add-card*`） | `styles/components/tpl-card.scss` | `funxui.css` |
| 表单（`tpl-input*`、`tpl-form-row`、`tpl-search*`） | `styles/components/tpl-form.scss` | `funxui.css` |
| 设置（`tpl-setting*`） | `styles/components/tpl-setting.scss` | `funxui.css` |
| 会话（`tpl-thread*`） | `styles/components/chat.scss` | `funxchat.css` |

整页模板只需要 `funxui.css`；chat 页面再额外引入 `funxchat.css`。

## 产物收敛

014 / 015 / 016 三条 issue 的共同结论是：**整页模板不再分包发布样式**。

| 产物 | 作用 | 状态 |
| --- | --- | --- |
| `funxui.css` | 所有整页模板（app / material / project / workspace / setting / dashboard …）+ 组件 + 工具类 | 唯一基础产物 |
| `funxchat.css` | chat 页面（`tpl-thread-*` / `tpl-chat-*` 与 chat 主题） | chat 专用 |
| `funxdocs.css` | 文档站布局与 markdown 排版 | 文档站专用 |
| `funxmark.css` | Markdown 渲染样式 | 可选 |

历史尝试里的 `funxadmin.css`（管理后台）、`funxpro.css`（专业版）、`funxtpl.css`（模板）
**不再发布，也不存在**（CDN 上均 404）。对应能力已收敛进 `funxui.css`：

- 管理后台类页面（`/app`、`/material`、`/setting`、`/dashboard` 等）→ `tpl-*` 语义类；
- 工具类（`flex` / `gap-*` / `p-3` / `text-sm` …）→ `styles/base/layout-utilities.scss`；
- 组件模板用到的 `vg-rate*`、`vg-statistic`、`vg-input-group` 等 → `styles/element|components/`。

因此业务方与 `@funxdata/template` 只需要记住一条：**整页模板引 `funxui.css`，
chat 页面再加 `funxchat.css`**，不要再去寻找 `funxadmin` / `funxpro` / `funxtpl` 这些旧包。

## 引入方式

```html
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/<version>/funxui.css">
```

模板侧用法见 `@funxdata/template` 的 `template/*` 与 `docs/`。

## 相关文档

- 类名映射与分层：`docs/dev/tpl-mapping.md`
- 主题机制：`/themes/home`
- 文档框架：`/themes/doc`
- Chat 页面预览：`/themes/chat-empty`
