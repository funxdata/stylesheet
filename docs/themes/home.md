# 主题（themes）

样式库内置 `light` 与 `dark` 两套主题，通过根节点 class 切换。本页是主题模块的入口：
先说明主题机制，再给出模板结构与整页预览的入口。

## 1. 主题入口

- `styles/themes/light.scss`：浅色主题（`@mixin theme`）
- `styles/themes/dark.scss`：深色主题（`@mixin theme`）
- `styles/funxdocs.scss`：文档站按 `.light` / `.dark` 作用域展开主题

## 2. 切换方式

在根节点或页面容器上添加 class：

```html
<!-- 浅色 -->
<body class="light">

<!-- 深色 -->
<body class="dark">
```

主题变量定义在 `:root`，切换 class 后由作用域内的覆盖规则生效。

### 2.1 运行时切换

```ts
const root = document.documentElement;
root.classList.toggle("dark", isDark);
root.classList.toggle("light", !isDark);
localStorage.setItem("theme", isDark ? "dark" : "light");
```

- 首屏渲染前读取 `localStorage`，避免闪烁
- 同时给 `html` 与 `body` 加 class，兼容不同层级的选择器
- 文档站顶部开关即使用这套逻辑

## 3. 主题变量

| 变量 | 说明 |
| --- | --- |
| `--theme-brand` | 品牌色 |
| `--theme-warn` | 警告色 |
| `--theme-error` | 错误色 |
| `--theme-info` | 信息色 |
| `--color-*` | 文本/背景/边框色阶 |
| `--bg-*` | 页面与卡片背景 |
| `--border-color-*` | 分隔线与边框 |
| `--radius-*` | 圆角 |

### 3.1 暗色覆盖示例

```css
.dark {
  --color-gray-900: #f8f8f8;
  --color-gray-700: #c9d1ce;
  --bg-white: #0f1413;
  --bg-gray-50: #161c1a;
}
```

- 暗色主题只覆盖变量，不复制整套组件样式
- 覆盖时保持语义不变：`--color-gray-900` 在两种主题下都是"最深的文字色"
- `tpl-*` 整页模板全部走这些令牌，深浅色切换不需要模板侧改动

## 4. 模板结构

文档站与业务页面共用同一套骨架，按主题拆成四级：

| 结构 | 类名 | 说明 |
| --- | --- | --- |
| 文档框架 | `doc-shell`、`doc-aside`、`doc-main` | 顶部导航 + 左侧菜单 + 右侧内容 |
| 页头 | `doc-header`、`doc-header-bar` | 固定高度 `4rem`，含品牌、导航与主题开关 |
| 侧栏菜单 | `doc-aside-groups`、`doc-aside-group` | 支持 `details` 折叠，分组标题带箭头 |
| 内容区 | `doc-content`、`markdown-body` | 最大宽度 `1200px`，居中排列 |

对应的说明页：

- 模板结构总览：`/themes/structure`（当前 doc-* / tpl-app* 骨架与渲染链路）
- `Doc 文档框架`：`/themes/doc`
- `HeaderDoc 页头`：`/themes/headerDoc`
- `AsideDoc 菜单`：`/themes/asideDoc`
- `AsideManage 菜单`：`/themes/asideManage`

## 5. 整页模板预览

「页面模板」分组下是独立整页预览（真实 `@funxdata/template` 模板 + 本仓库 `tpl-*` 样式），
用来直接观察布局与配色效果：

| 页面 | 路由 |
| --- | --- |
| Material 素材管理 | `/themes/tpl-material` |
| Workspace 工作区 | `/themes/tpl-workspace` |
| Setting 设置 | `/themes/tpl-setting` |
| Project 项目列表 | `/themes/tpl-project` |
| Dashboard 工作台 | `/themes/tpl-dashboard` |
| Detail 详情页 | `/themes/tpl-detail` |
| Result 结果页 | `/themes/tpl-result` |
| Exception 异常页 | `/themes/tpl-exception` |

预览页顶部可切换浅色 / 深色，并在模板之间快速切换。
完整类名与落点见 [`docs/dev/tpl-mapping.md`](../dev/tpl-mapping.md)。

## 6. 新增主题

1. 在 `styles/themes/` 下新建 `xxx.scss`，导出 `@mixin theme`
2. 在 `styles/funxdocs.scss` 里 `@use` 并挂到对应作用域 class
3. 只覆盖需要的变量，未覆盖的继承 `:root` 默认值
4. 在 `docs/themes/home.md` 与本文档同步说明

## 7. 常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 切换后部分区域不变 | 该区域样式写死了颜色 | 改为 `var(--…)` |
| 切换闪烁 | class 在 JS 加载后才加 | 在 `<head>` 内联脚本尽早设置 |
| 暗色下对比度不足 | 直接复用浅色变量 | 补充 `.dark` 覆盖并检查对比度 |
| 整页预览里侧栏不动 | 预览把侧栏改成了静态定位 | 正常表现，预览内不跟随滚动 |

## 8. 相关文档

- 模板结构总览：`/themes/structure`
- 页面模板结构与预览：`/themes/templates`
- Chat 页面结构：`/themes/chat`
- Markdown 模块规范：`/themes/markdown-guide`
- Markdown 渲染示例：`/themes/markdown`（总览；基础排版 / 列表与表格 / 代码与高亮 / 图片与媒体 / 提示块与折叠）
- 颜色与色阶：`/ele/color`
- 字号与排版：`/ele/typography`
- 样式架构：`docs/dev/scss-architecture.md`
- 整页模板类名映射：`docs/dev/tpl-mapping.md`
