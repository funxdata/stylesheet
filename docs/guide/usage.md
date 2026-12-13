# 安装与使用

## 1. 从 CDN 引入样式

在 `index.html` 中按顺序引入版本化地址（版本号见 [`cdn.md`](./cdn.md#1-最新版本)）：

```html
<!-- 基础 UI 组件（button、input 等） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.10/funxui.css">
```

文档网站还需要额外引入文档专用样式：

```html
<!-- 文档网站专用：布局 + markdown 排版 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.10/funxdocs.css">
```

业务项目只需要 `funxui.css`，不要引入 `funxdocs.css`。

调试或渲染 chat 类型模板时，再额外引入：

```html
<!-- chat 模板专用 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.10/funxchat.css">
```

普通页面不要引入 `funxchat.css`。

图标字体由独立的 dytes `web` 包 [`icons`](https://github.com/funxdata/icons)
提供，支持 CDN 与本地两种使用模式，见下一节。

需要用 `fetch` 或打包工具管理版本时，文件清单与索引查询方式见
[`cdn.md`](./cdn.md)。

## 2. 图标：CDN 与本地两种模式

图标类使用 `icon-*` 前缀，例如：

```html
<i class="icon-home"></i>
```

### 2.1 CDN 模式

> ⚠️ `icons@0.1.1` / `0.1.2` 的 CDN 产物 Content-Type 是 `application/octet-stream`
> （[dytes#42](https://github.com/dytescn/dytes/issues/42)），引入后图标全部空白。
> 修复前 CDN 只能用 `0.1.0`（150 个图标）；需要 `0.1.2` 的新图标请用 2.2 的本地模式。

```html
<!-- 修复前唯一可用的 CDN 版本 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/icons/0.1.0/ic.css">
```

- 适合临时页面和不使用 dytes 的项目。
- 升级时修改 URL 中的版本号。
- `ic.css` 与 `ic.woff2` 等字体文件在同一版本目录，浏览器会自动加载。

### 2.2 本地模式（dytes 安装，本仓库默认）

在 `dytes.json` 中声明依赖（本仓库已配置）：

```json
"dependencies-web": {
  "icons": "0.1.2"
}
```

或直接安装：

```bash
dytes install web icons@0.1.2
```

安装后产物位于应用根目录的 `web/icons/`，页面引用本地文件：

```html
<link rel="stylesheet" href="/web/icons/ic.css">
```

- 适合桌面应用、内网和离线部署。
- 安装后不再依赖 CDN；版本由 `dytes.json` / `dytes.lock` 管理。

| 对比项 | CDN 模式 | 本地模式 |
| --- | --- | --- |
| 页面引用 | `https://packages.funxdata.com/webs/icons/<version>/ic.css` | `/web/icons/ic.css` |
| 版本管理 | URL 中的版本号 | `dytes.json` / `dytes.lock` |
| 离线可用 | 否 | 是 |
| 适用场景 | 文档站、轻量页面 | 桌面应用、内网部署 |

## 3. 使用 token

```css
.card {
  color: var(--neutral-dark);
  background: var(--surface);
  border: 1px solid var(--neutral-light);
  border-radius: 0.75rem;
}
```

不要在业务样式里写 `#1D4ED8` 这类色值，改为 `var(--primary)`。

## 4. 使用组件类

```html
<button class="vg-btn btn-type-brand btn-size-md">保存</button>
<i class="icon-search"></i>
```

`vg-*` 来自 `funxui.css`；`icon-*` 图标类由
[`funxdata/icons`](https://github.com/funxdata/icons) 提供（用法见第 2 节）。

## 5. 页面模板

页面结构类 `tpl-*` 不属于本仓库，由独立的
[`funxdata/template`](https://github.com/funxdata/template) 仓库提供。安装后直接使用：

```ts
import { app_tpl } from "@funxdata/template/uitpl";
```

template 只输出 class，`tpl-*` 等样式由本仓库发布的 `funxui.css` 提供，
不再需要 `bindTemplateStyles()`。

本仓库只负责样式产物，不再包含 `template` 子模块。

## 6. 主题切换

主题通过根节点 class 控制：

```html
<body class="light">…</body>
<!-- 或 -->
<body class="dark">…</body>
```

`light` / `dark` 目前共用同一组变量名，切换时只覆盖变量值。

## 7. 开发方式

- 本仓库：`deno task view` 启动文档站
- 发布与 CDN 缓存说明：[`cdn.md`](./cdn.md)
- 业务项目：按 `cdn.md` 固定版本引用 CDN 产物

## 8. template 渲染引擎（旧版 API）

> template 渲染引擎使用方法示例：

```typeScript
// 导入template
import template from 'template';
import { card } from 'fx-pages/module/card';
// 插入数据
const data = {
    "body": "StringNode",
    "name": "Zhang", 
    "age": 10
}
// 循环插入数据
const forData: [
    {"name": "Zhang", "age": 10 },
    {"name": "Wang", "age": 20 }
]
// template常用方法
template.nodeAfterbeginRender(card.default,data,Node)         // 根据node节点，插入元素内部的第一个子节点之前
template.nodeAfterbeginRenderFor(card.default,forData,Node)   // 根据node节点，循环插入元素内部的第一个子节点之前
template.nodeBeforeendRender(card.default,data,Node)          // 根据node节点，插入元素内部的最后一个子节点之后
template.nodeBeforeendRenderFor(card.default,forData,Node)    // 根据node节点，循环插入元素内部的最后一个子节点之后
template.nodeRender(card.default,data,Node)                   // 根据node节点页面渲染
template.nodeRenderFor(card.default,forData,Node)             // 根据node节点循环渲染
template.render(card.default,data,StringNode)                 // 根据自定义节点页面渲染
template.renderFor(card.default,forData,StringNode)           // 根据自定义节点循环渲染
template.tplhtml(card.default,data)                           // 页面渲染

```
