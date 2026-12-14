# 页面模板（templates）

本页是整页模板的总览与结构分析。每个模板都有独立的整页预览，用
[`@funxdata/template`](https://github.com/funxdata/template) 的真实模板渲染，
配合本仓库的 `tpl-*` 语义类，用来查看整体样式效果（不再把文档页拼进画布）。

## 1. 预览入口

| 页面 | 路由 | 模板 | 覆盖的模块 |
| --- | --- | --- | --- |
| Material 素材管理 | `/themes/tpl-material` | `app_tpl` + `material_tpl` | 页头、工具条、标签页、紧凑卡片网格、新建卡 |
| Workspace 工作区 | `/themes/tpl-workspace` | `app_tpl` + `workspace_tpl` | 页头、标签页、面包屑、设计文件卡片网格 |
| Setting 设置 | `/themes/tpl-setting` | `app_tpl` + `setting_tpl` | 页头、标签页、设置列表、分组设置、输入框 |
| Project 项目列表 | `/themes/tpl-project` | `app_tpl` + `project_tpl` | 页头、工具条、搜索、分页、新建卡、项目卡网格 |
| Dashboard 工作台 | `/themes/tpl-dashboard` | `app_tpl` + `dashboard_tpl` | 欢迎卡（`vg-card`）、指标卡（`vg-statistic`）、快捷操作、最近活动 |
| Detail 详情页 | `/themes/tpl-detail` | `app_tpl` + `detail_tpl` | 标题操作行 + 字段列表（`vg-card`） |
| Result 结果页 | `/themes/tpl-result` | `app_tpl` + `result_tpl` | 状态图标、标题、描述、后续操作 |
| Exception 异常页 | `/themes/tpl-exception` | `app_tpl` + `exception_tpl` | 403 / 404 / 500 状态页 |

预览页顶部工具栏可以：

- 返回本总览（「← 页面模板」）；
- 用下拉框在同一组模板之间切换；
- 切换浅色 / 深色主题，观察 `tpl-*` 在两种主题下的配色。

---

## 2. 模板体系

整页模板统一由 `app_tpl` 作为外壳，内部 `include` 具体页面模板：

```text
app_tpl
├─ tpl_app_aside（tpl-app-aside：logo / 图标菜单 / 用户）
└─ main.tpl-app-main
   └─ <page>_tpl
      └─ tpl-page（material / workspace / setting / project）
         ├─ tpl-page-header
         ├─ tpl-page-toolbar
         └─ tpl-page-body
            └─ tpl-page-section
               ├─ tpl-tabs-block / tpl-page-section-header
               ├─ tpl-grid（tpl-card / tpl-add-card）
               ├─ tpl-setting-list（tpl-setting-item）
               └─ tpl-empty
```

- 公共骨架：`tpl-page`、`tpl-page-header`、`tpl-page-toolbar`、`tpl-page-body`、
  `tpl-page-section`、`tpl-section-header`、`tpl-action`、`tpl-page-empty`；
- 卡片：`tpl-grid`、`tpl-card`、`tpl-add-card` 及三类卡片模板；
- 表单：`tpl-input`、`tpl-form-row`、`tpl-search`；
- 设置：`tpl-setting-list`、`tpl-setting-item`；
- 导航：`tpl-tabs`、`tpl-breadcrumbs`、`tpl-pagination`；
- 数据展示：`tpl-statistic`。

`dashboard_tpl`、`detail_tpl`、`result_tpl`、`exception_tpl` 不使用 `tpl-page` 骨架，
而是直接组合 `row` / `rowcolumn` / `flex1` / `gap-10` 等工具类与 `vg-card`、`vg-btn`，
与旧版业务页保持兼容。

---

## 3. 公共页面骨架组件

| 模板 | 输出类名 | 样式落点 | 核心字段 |
| --- | --- | --- | --- |
| `tpl_page` | `tpl-page` | `tpl-page.scss` | `title`、`subtitle`、`actions`、`slots` |
| `tpl_page_header` | `tpl-page-header`、`tpl-page-heading`、`tpl-page-title`、`tpl-page-subtitle`、`tpl-page-actions` | `tpl-page.scss` | `title`、`subtitle`、`actions[]` |
| `tpl_page_toolbar` | `tpl-page-toolbar`、`tpl-toolbar-right` | `tpl-page.scss` | `search`、`filters[]`、`pagination`、左右插槽 |
| `tpl_page_body` | `tpl-page-body` | `tpl-page.scss` | `content`、`sections[]` |
| `tpl_page_section` / `tpl_section_header` | `tpl-page-section`、`tpl-page-section-header`、`tpl-page-section-title`、`tpl-page-section-extra` | `tpl-page.scss` | `title`、`extra`、`content` |
| `tpl_page_empty` | `tpl-empty`、`tpl-empty-icon`、`tpl-empty-title`、`tpl-empty-desc` | `tpl-page.scss` | `icon`、`title`、`description` |
| `tpl_action` | `vg-btn` + `btn-size-*` + `btn-type-*` | `button.scss` | `key`、`title`、`icon`、`variant`、`size`、`href`、`disabled` |
| `tpl_tabs` | `tpl-tabs`、`tpl-tabs-item`（`is-active`） | `tpl-page.scss` | `items[]`（`title` / `key` / `href` / `active`） |
| `tpl_breadcrumbs` | `tpl-breadcrumbs`、`tpl-breadcrumbs-sep`、`tpl-breadcrumbs-current` | `tpl-page.scss` | `items[]`（`title` / `href`） |
| `tpl_search` | `tpl-search`、`tpl-search-icon` | `tpl-form.scss` | `placeholder`、`id`、`value` |

约定：

- `tpl_page` 默认按「页头 → 工具条 → 主体」渲染，页面模板也可以自己输出等价结构；
- 工具条右侧的搜索 / 筛选 / 分页统一收进 `tpl-toolbar-right`；
- 操作按钮统一由 `tpl_action` 输出，禁用态使用 `disabled` / `aria-disabled`，
  样式仍走 `.vg-btn` 体系，不在页面模板里单独写颜色；
- 空态统一由 `tpl_page_empty` 输出，卡片网格、设置列表在没有数据时自动回退到它。

---

## 4. 各页面模板结构分析

### 4.1 Material 素材管理（`material_tpl`）

```text
tpl-page[data-page="material"]
├─ tpl-page-header            标题 / 副标题 / 上传操作
├─ tpl-page-toolbar           tpl-search + 筛选按钮
└─ tpl-page-body
   └─ tpl-page-section
      ├─ tpl-tabs-block > tpl-tabs（全部 / 图片 / 视频 / 文档）
      └─ tpl-media-grid（空数据时回退 tpl-page-empty）
         └─ tpl-media-card > tpl-card / tpl-card-tools / tpl-card-cover / tpl-card-body
```

| 数据字段 | 说明 |
| --- | --- |
| `title` / `subtitle` | 页头主副标题 |
| `actions[]` | 页头操作（上传素材，`variant: "brand"`） |
| `search` | 工具条搜索框配置 |
| `filters[]` | 工具条左侧额外筛选 |
| `tabs[]` | 类型标签 |
| `items[]` | 素材卡片（`id`、`name`、`updated_at`、`cover`、`type_icon`、`actions`、`actionsLayout`） |
| `empty` | 空状态文案与图标 |

素材页在预览中通过 `tpl-grid--compact`、`tpl-card--compact`、`tpl-add-card--compact`
切换为紧凑规格（`minmax(6rem)`、封面 `1/1`、仅显示名称、操作悬停出现）；
样式中也用 `[data-page="material"]` 作为兜底选择器。

### 4.2 Workspace 工作区（`workspace_tpl`）

```text
tpl-page[data-page="workspace"]
├─ tpl-page-header            项目标题 / 副标题 / 新建设计
├─ tpl-page-toolbar
│  ├─ tpl-tabs                文件 / 成员 / 设置
│  └─ tpl-toolbar-right       面包屑 + 操作按钮
└─ tpl-page-body
   └─ tpl-page-section
      └─ tpl-design-grid（空数据回退 tpl-page-empty）
         └─ tpl-design-card > tpl-card / 封面 / 名称 / 更新时间 / 悬停操作
```

| 数据字段 | 说明 |
| --- | --- |
| `project` | 当前项目（`name` / `description`） |
| `tabs[]` | 文件 / 成员 / 设置标签 |
| `breadcrumbs[]` | 面包屑（最后一项为当前页） |
| `actions[]` | 页头右侧操作 |
| `files[]` | 设计文件（`name`、`updated_at_display`、`cover`、`icon_svg`、`actions`） |
| `empty` | 空状态 |

工作区是 `tpl-page-toolbar` 左右插槽的典型用法：左侧放 `tpl-tabs`，
右侧放 `tpl_breadcrumbs` 与操作按钮。

### 4.3 Setting 设置（`setting_tpl`）

```text
tpl-page[data-page="setting"]
├─ tpl-page-header
└─ tpl-page-body
   ├─ tpl-page-section
   │  ├─ tpl-tabs-block > tpl-tabs（基础设置 / 设计软件）
   │  └─ tpl-setting-list
   │     └─ tpl-setting-item（头像 / 标题 / 描述 / 输入 / 操作）
   └─ tpl-page-section（分组）
      ├─ tpl-page-section-header（分组标题 + 右侧说明）
      └─ tpl-setting-list
```

| 数据字段 | 说明 |
| --- | --- |
| `tabs[]` | 设置分类 |
| `items[]` | 设置项：`key`、`title`、`description`、`avatar`、`value`、`input`、`accept`、`button` |
| `groups[]` | 分组设置：`key`、`title`、`extra`、`items[]` |
| `empty` | 空状态 |

设置项的输入控件使用 `tpl-input`（`styles/components/tpl-form.scss`），
按钮复用 `tpl_action`；分组区通过 `tpl-page-section-header` 与上一组拉开层级。

### 4.4 Project 项目列表（`project_tpl`）

```text
tpl-page[data-page="project"]
├─ tpl-page-header            所有项目 / 新建项目
├─ tpl-page-toolbar           tpl-search + 已归档筛选 + tpl-pagination
└─ tpl-page-body
   └─ tpl-page-section
      └─ tpl-project-grid（空数据回退 tpl-page-empty）
         ├─ tpl-add-card（创建项目）
         └─ tpl-project-card > a.tpl-card / 封面 / 名称 / 更新时间 / 头像
```

| 数据字段 | 说明 |
| --- | --- |
| `actions[]` | 新建项目按钮 |
| `search` / `filters[]` | 工具条搜索与归档筛选 |
| `pagination` | `{ total, num, amount }`，输出 `vg-paginations` |
| `addCard` | 新建卡（`key`、`title`、`icon`） |
| `items[]` | 项目卡（`name`、`updated_at`、`cover`、`icon`、`href`） |
| `empty` | 空状态 |

### 4.5 Dashboard 工作台（`dashboard_tpl`）

```text
row.rowcolumn.flex1.gap-10
├─ vg-card（欢迎区：vg-card-body > vg-card-title / vg-card-text）
├─ row.gap-10
│  └─ tpl_statistic（vg-card.vg-statistic：标题 / 图标 / 数值 / 趋势 / 说明）
└─ row.gap-10
   ├─ vg-card（快捷操作：vg-btn.btn-size-sm）
   └─ vg-card（最近活动：ul > li）
```

| 数据字段 | 说明 |
| --- | --- |
| `welcome` / `subtitle` | 欢迎语与说明 |
| `stats[]` | 指标卡（`title`、`value`、`prefix`、`suffix`、`icon`、`trend`、`trendText`、`description`） |
| `quickActions[]` | 快捷操作（`title`、`href` 或 `key`） |
| `activities[]` | 最近活动（`title`、`time`） |

### 4.6 Detail 详情页（`detail_tpl`）

```text
row.rowcolumn.flex1.gap-10
├─ row.align-center.justify-space-between
│  ├─ 标题 + 副标题
│  └─ row.gap-10 > tpl_action（编辑 / 确认）
└─ vg-card > vg-card-body > ul > li（字段名 + 字段值）
```

字段：`title`、`subtitle`、`items[]`（`label` / `value`）、`actions[]`。

### 4.7 Result 结果页（`result_tpl`）

```text
vg-card > vg-card-body.text-center
├─ i.vg-icon（成功 / 错误图标）
├─ 标题 + 描述
└─ row.justify-center.gap-10 > tpl_action（查看素材 / 继续上传）
```

字段：`status`（`success` / `warning` / `error` / `info`）、`title`、`description`、`actions[]`。

### 4.8 Exception 异常页（`exception_tpl`）

```text
vg-card > vg-card-body.text-center
├─ 状态码（font-size-24）
├─ 标题 + 描述
└─ row.justify-center.gap-10 > tpl_action（返回首页）
```

字段：`code`、`title`、`description`、`actions[]`。

---

## 5. 卡片与网格系统

| 模板 | 输出类名 | 样式落点 | 说明 |
| --- | --- | --- | --- |
| `tpl_media_grid` / `tpl_project_grid` / `tpl_design_grid` | `tpl-grid` | `tpl-card.scss` | 自适应网格，`minmax` 控制列宽 |
| `tpl_media_card` | `tpl-card`、`tpl-card-tools`、`tpl-card-tools-inline`、`tpl-card-action`、`tpl-card-cover`、`tpl-card-placeholder`、`tpl-card-body`、`tpl-card-main`、`tpl-card-name`、`tpl-card-meta`、`tpl-card-avatar` | `tpl-card.scss` | 素材卡，操作可收进 `vg-dropdowns` 或内联展示 |
| `tpl_project_card` | 复用 `tpl-card` 系列 | `tpl-card.scss` | 整卡为链接 |
| `tpl_design_card` | `tpl-card`、`tpl-card-fileicon`、`tpl-card-tools-bottom` | `tpl-card.scss` | 设计文件卡，操作在悬停时出现 |
| `tpl_add_card` | `tpl-add-card`、`tpl-add-card-icon`、`tpl-add-card-text` | `tpl-card.scss` | 新建卡，占一个网格单元 |

两种规格：

| 规格 | 修饰类 | 用途 | 表现 |
| --- | --- | --- | --- |
| 默认 | 无 | 项目卡、设计文件卡 | `minmax(11rem)`、封面 `16/10`、名称 / 时间 / 操作常显 |
| 紧凑 | `tpl-grid--compact`、`tpl-card--compact`、`tpl-add-card--compact`，或 `[data-page="material"]` 兜底 | 素材墙 | `minmax(6rem)`、封面 `1/1`、只显示名称、操作悬停出现 |

---

## 6. 渲染流程（预览页）

```text
src/rout/tpl_preview.ts
├─ 引入 @funxdata/template/uitpl 的 app_tpl / *_tpl 与 uicomps 的 tpl_* 组件
├─ registerTemplates：TplToHtml.compile -> loadTemplate（同步 + async）
├─ shell：工具栏（返回、标题、下拉切换、主题按钮）
└─ TplToHtml.renderAsync(scenario.tpl, scenario.data) -> 注入 #tpl-preview-stage
```

预览页面的场景切换使用 `.vg-dropdowns-modules` 自定义下拉（`theme_preview.ts`），
不依赖原生 `<select>`，确保暗色主题下菜单样式可控。

---

## 7. 类名与落点

`tpl-*` 语义类与对应文件见 [`docs/dev/tpl-mapping.md`](../dev/tpl-mapping.md)：

| 模块 | 文件 | 产物 |
| --- | --- | --- |
| 骨架（`tpl-app*`、`tpl-shell*`、`tpl-aside-*`） | `styles/components/tpl-shell.scss` | `funxui.css` |
| 页面（`tpl-page*`、`tpl-tabs*`、`tpl-breadcrumbs*`、`tpl-empty*`） | `styles/components/tpl-page.scss` | `funxui.css` |
| 卡片（`tpl-card*`、`tpl-grid`、`tpl-add-card*`） | `styles/components/tpl-card.scss` | `funxui.css` |
| 表单（`tpl-input*`、`tpl-form-row`、`tpl-search*`） | `styles/components/tpl-form.scss` | `funxui.css` |
| 设置（`tpl-setting*`） | `styles/components/tpl-setting.scss` | `funxui.css` |
| 会话（`tpl-thread*`、`tpl-chat-*`） | `styles/components/chat.scss` | `funxchat.css` |
| 状态（`tpl-state*`、`tpl-alert*`） | `styles/components/tpl-state.scss` | `funxui.css` |

整页模板只需要 `funxui.css`；chat 页面再额外引入 `funxchat.css`。

---

## 8. 产物收敛

014 / 015 / 016 三条 issue 的共同结论是：**整页模板不再分包发布样式**。

| 产物 | 作用 | 状态 |
| --- | --- | --- |
| `funxui.css` | 所有整页模板（app / material / project / workspace / setting / dashboard …）+ 组件 + 工具类 | 唯一基础产物 |
| `funxchat.css` | chat 页面（`tpl-thread-*` / `tpl-chat-*` 与 chat 主题） | chat 专用 |
| `funxdocs.css` | 文档站布局与预览工具栏 | 文档站专用 |
| `funxmark.css` | Markdown 渲染样式 | 可选，详见 [Markdown 模块规范](/themes/markdown-guide) |

历史尝试里的 `funxadmin.css`（管理后台）、`funxpro.css`（专业版）、`funxtpl.css`（模板）
**不再发布，也不存在**（CDN 上均 404）。对应能力已收敛进 `funxui.css`：

- 管理后台类页面（`/app`、`/material`、`/setting`、`/dashboard` 等）→ `tpl-*` 语义类；
- 工具类（`flex` / `gap-*` / `p-3` / `text-sm` …）→ `styles/base/layout-utilities.scss`；
- 组件模板用到的 `vg-rate*`、`vg-statistic`、`vg-input-group` 等 → `styles/element|components/`。

因此业务方与 `@funxdata/template` 只需要记住一条：**整页模板引 `funxui.css`，
chat 页面再加 `funxchat.css`**，不要再去寻找 `funxadmin` / `funxpro` / `funxtpl` 这些旧包。

---

## 9. 使用与扩展建议

- 新页面优先复用 `tpl_page` 与公共组件，不要另起页面骨架类名；
- 页面高度交给业务容器，`app_tpl` 依赖外层高度 100% 才能铺满；
- 页面内的交互靠 `data-action` / `data-tab` / `data-key` 绑定，样式不写事件逻辑；
- 需要临时覆盖样式时，使用页面级修饰类（如 `tpl-grid--compact`），不要改公共选择器；
- 模板新增类名时，同步在 `tpl-*` 对应 SCSS 文件补齐规则并更新
  [`docs/dev/tpl-mapping.md`](../dev/tpl-mapping.md)。

相关文档：

- 模板结构总览：[模板结构（structure）](/themes/structure)
- Chat 页面结构：[Chat 页面（chat）](/themes/chat)
- 类名落点表：[`docs/dev/tpl-mapping.md`](../dev/tpl-mapping.md)
