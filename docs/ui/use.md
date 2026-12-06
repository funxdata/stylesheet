# 安装与使用

## 1. 从 CDN 引入样式

在 `index.html` 中按顺序引入版本化地址（版本号见 [`cdn.md`](./cdn.md#1-最新版本)）：

```html
<!-- 设计 token + 组件样式 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.0.6/funxui.css">
```

图标字体样式不在本仓库发布，改由
[`funxdata/icons`](https://github.com/funxdata/icons) 提供。

需要用 `fetch` 或打包工具管理版本时，文件清单与索引查询方式见
[`cdn.md`](./cdn.md)。

## 2. 使用 token

```css
.card {
  color: var(--neutral-dark);
  background: var(--surface);
  border: 1px solid var(--neutral-light);
  border-radius: 0.75rem;
}
```

不要在业务样式里写 `#1D4ED8` 这类色值，改为 `var(--primary)`。

## 3. 使用组件类

```html
<button class="vg-btn btn-type-brand btn-size-md">保存</button>
<span class="vg-icon ic-search"></span>
```

`vg-*` 来自 `funxui.css`；`ic-*` 图标字体样式由
[`funxdata/icons`](https://github.com/funxdata/icons) 提供。

## 4. 页面模板

页面结构类 `tpl-*` 不属于本仓库，由独立的
[`funxdata/template`](https://github.com/funxdata/template) 仓库提供。安装后直接使用：

```ts
import { app_tpl } from "@funxdata/template/uitpl";
```

template 只输出 class，`tpl-*` 等样式由本仓库发布的 `funxui.css` 提供，
不再需要 `bindTemplateStyles()`。

本仓库只负责样式产物，不再包含 `template` 子模块。

## 5. 主题切换

主题通过根节点 class 控制：

```html
<body class="light">…</body>
<!-- 或 -->
<body class="dark">…</body>
```

`light` / `dark` 目前共用同一组变量名，切换时只覆盖变量值。

## 6. 开发方式

- 本仓库：`deno task view` 启动文档站
- 发布与 CDN 缓存说明：[`cdn.md`](./cdn.md)
- 业务项目：按 `cdn.md` 固定版本引用 CDN 产物
