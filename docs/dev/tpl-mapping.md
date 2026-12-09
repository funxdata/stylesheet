# 整页模板 `tpl-*` 与样式库的对应关系

`funxdata/template` 的整页模板输出的是 `tpl-*` 语义类，旧样式库只有 `vg-*`。
本文记录两套命名的拆解方式、落点文件与引入方式，供模板与样式两边同步。

## 1. 分层原则

| 层 | 内容 | 产物 |
| --- | --- | --- |
| 基础层 `styles/base/` | 通用工具类（display / flex / 间距 / 字号 / 颜色） | `funxui.css` |
| 元素层 `styles/element/` | 原子组件（按钮、图标、评分） | `funxui.css` |
| 组件层 `styles/components/` | 页面骨架与业务组件（`tpl-*`、`vg-*`） | `funxui.css` |
| 主题层 `styles/themes/` | 模板专属主题（chat 会话、亮/暗主题令牌） | `funxchat.css` / 皮肤 |

原则：**整页模板的公共骨架与页面结构进 `funxui.css`；会话类的模板样式跟主题走**
（`tpl-thread-*` 与 `tpl-chat-*` 同属 chat 主题，只进 `funxchat.css`）。

## 2. `tpl-*` 落点表

| 模板类 | 含义 | 落点文件 |
| --- | --- | --- |
| `tpl-app`、`tpl-app-aside`、`tpl-app-main` | 应用壳（侧栏 + 主内容） | `styles/components/tpl-shell.scss` |
| `tpl-aside-logo`、`tpl-aside-menus`、`tpl-aside-item*`、`tpl-aside-footer` | 应用侧栏 | `styles/components/tpl-shell.scss` |
| `tpl-shell`、`tpl-shell-aside`、`tpl-shell-main`、`tpl-shell-panel`、`tpl-shell-header` | 三栏壳 | `styles/components/tpl-shell.scss` |
| `tpl-page`、`tpl-page-header`、`tpl-page-heading`、`tpl-page-title`、`tpl-page-subtitle`、`tpl-page-actions` | 页面与页头 | `styles/components/tpl-page.scss` |
| `tpl-page-toolbar`、`tpl-toolbar-right` | 工具条 | `styles/components/tpl-page.scss` |
| `tpl-page-body`、`tpl-page-section`、`tpl-page-section-header/-title/-extra` | 页面主体与区块 | `styles/components/tpl-page.scss` |
| `tpl-tabs`、`tpl-tabs-block`、`tpl-tabs-item` | 标签页 | `styles/components/tpl-page.scss` |
| `tpl-breadcrumbs`、`tpl-breadcrumbs-sep`、`tpl-breadcrumbs-current` | 面包屑 | `styles/components/tpl-page.scss` |
| `tpl-empty`、`tpl-empty-icon/-title/-desc` | 空状态 | `styles/components/tpl-page.scss` |
| `tpl-grid`、`tpl-card*`、`tpl-add-card*` | 卡片网格与新建卡 | `styles/components/tpl-card.scss` |

卡片有两种规格（`styles/components/tpl-card.scss`）：

| 规格 | 修饰类 | 用途 | 表现 |
| --- | --- | --- | --- |
| 默认 | 无 | 项目卡、设计文件卡 | `minmax(11rem)`、封面 `16/10`、名称/时间/操作常显 |
| 紧凑 | `tpl-grid--compact`、`tpl-card--compact`、`tpl-add-card--compact` | 素材墙等大量列表 | `minmax(6rem)`、封面 `1/1`、只显示名称、操作悬停才出现 |

紧凑规格同时用 `[data-page="material"]` 兜底：模板还没输出修饰类时，素材页也按紧凑规格渲染。
| `tpl-input`、`tpl-input-row`、`tpl-input-label`、`tpl-form-row`、`tpl-search*` | 表单 | `styles/components/tpl-form.scss` |
| `tpl-setting-list`、`tpl-setting-item`、`tpl-setting-main/-title/-desc`、`tpl-setting-avatar`、`tpl-setting-input/-file/-actions` | 设置列表 | `styles/components/tpl-setting.scss` |
| `tpl-thread*` | 会话布局（chat 页） | `styles/components/chat.scss`（随 `funxchat.css` 发布） |

## 3. 与现有 `vg-*` 的关系

两套类并存，不是替换关系：

| 旧类 | 新语义类 | 处理方式 |
| --- | --- | --- |
| `vg-asides` / `vg-asides-menus` | `tpl-app-aside` / `tpl-aside-*` | 各自保留，`tpl-*` 为 template 新模板服务 |
| `vg-mains` / `vg-main-doc` | `tpl-app-main` / `tpl-page` | 保留旧类；新模板只用 `tpl-*` |
| `vg-headers-doc` | `tpl-page-header` | 保留 |
| `vg-card` | `tpl-card` | 保留；`vg-card` 仍用于 `vg-statistic` 等旧卡片 |
| `vg-tables` | 未提供 `tpl-table` | 列表页继续复用 `vg-tables` |
| `vg-tabs` | `tpl-tabs` | 保留 |
| `vg-breadcrumbs` | `tpl-breadcrumbs` | 保留 |
| `vg-input` | `tpl-input` | 保留 |

约定：新模板只依赖 `tpl-*` + 工具类 + 少量 `vg-*` 原子类（`vg-btn`、`vg-icon`、`vg-avatar`、`vg-dropdowns`）。

## 4. 通用工具类（issue 015）

整页模板会用到一批 Tailwind 风格工具类，现在收进 `styles/base/layout-utilities.scss`
并进入 `funxui.css`：

`flex`、`inline-flex`、`flex-col`、`flex-wrap`、`flex-1`、`items-start/center/end`、
`justify-start/center/between/end`、`gap-1`、`gap-3`、`space-y-1`、`p-3`、
`w-100%`（转义 `.w-100\%`）、`h-100%`、`text-sm`、`font-medium`、`text-muted-foreground`。

`funxchat.css` 只保留 chat 专属工具类（`.chat-*`），不再承载通用部分。

## 5. 引入方式

```html
<!-- 整页模板（/app、/material 等）：只需要 funxui -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/<version>/funxui.css">

<!-- chat 页面（tpl-thread / tpl-chat-*）：再引 funxchat -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/<version>/funxchat.css">
```

### 5.1 产物收敛

本仓库只发布四个产物：`funxui.css`、`funxchat.css`、`funxdocs.css`、`funxmark.css`。
`funxadmin.css`（管理后台）、`funxpro.css`（专业版）、`funxtpl.css`（模板）这类分包
**不再发布**（CDN 上均 404），能力已收敛：

| 旧分包想解决的问题 | 现在的位置 |
| --- | --- |
| 管理后台整页布局 | `funxui.css` 的 `tpl-*` 语义类（`tpl-shell` / `tpl-page` / `tpl-card` …） |
| 工具类 | `funxui.css` 的 `styles/base/layout-utilities.scss` |
| 组件模板缺的 `vg-*` | `styles/element|components/` 下的 `vg-rate*`、`vg-statistic`、`vg-input-group`、`vg-drawers-module*` |

因此不需要按页面类型拆产物：**整页模板引 `funxui.css`，chat 页再加 `funxchat.css`**。

## 6. 尚未覆盖

- `tpl-table`：列表页仍由 `vg-tables` 承载，如后续新增语义类需另建文件；
- 整页模板的深浅色：`tpl-*` 全部走 `--bg-*` / `--color-*` / `--border-*` 令牌，
  主题切换沿用根节点 `.light` / `.dark` 类，不需要模板侧改动。

## 7. 使用建议

1. **只引 `funxui.css`**：整页模板不再需要为 `flex`、`items-center` 这类工具类去引
   `funxchat.css`；只有 chat 页面（`tpl-thread-*` / `tpl-chat-*`）才加 `funxchat.css`。
2. **优先 `tpl-*`**：新模板只依赖 `tpl-*` + 工具类 + 少量原子类
   （`vg-btn`、`vg-icon`、`vg-avatar`、`vg-dropdowns`）；`vg-asides` / `vg-mains` /
   `vg-main-doc` 只服务旧模板。
3. **卡片按密度二选一**：项目卡、设计文件卡用默认规格；素材墙这类大量列表加
   `tpl-grid--compact` + `tpl-card--compact`（`minmax(6rem)`、封面 `1/1`、只显示名称、
   操作悬停才出现）。模板未输出修饰类时，`[data-page="material"]` 会兜底。
4. **`tabs` 必传 `key`**：否则渲染出 `data-tab="undefined"`，语义与事件委托都会失效。
5. **hover 只做颜色/阴影**：卡片不再做位移与封面缩放，避免鼠标进出时「跳一下」；
   需要强调时用 `border-color` + `box-shadow`。
6. **深浅色不改模板**：所有颜色走 `--bg-*` / `--color-*` / `--border-*`；
   暗色下 `--bg-gray-50` 已随主题反转（`#131414`），页面底与卡片不会再有白底。
7. **组件层缺口已补**：`vg-rate*`、`vg-statistic`、`vg-input-group`、
   `vg-drawers-module(-title)` 均有规则；`vg-img`、`vg-aside-chatgpt-*` 属旧代码，不再扩展。
8. **验证入口**：`/themes/tpl-*` 八个整页预览可直接看效果，工具栏支持浅/深色与模板切换；
   类名缺失可用 `grep -c` 比对产物，例如
   `grep -o "\.tpl-[a-z-]*" assets/funxui.css | sort -u`。

