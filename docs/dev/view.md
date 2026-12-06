# 开发服务器（deno task view）

## 启动

```bash
deno task view
# 指定端口
PORT=9000 deno task view
```

默认监听 `0.0.0.0:8864`，局域网可通过 `http://<本机IP>:8864` 访问。

## 调试模式与热刷新

`deno task view` 是常驻调试服务器，修改以下文件后浏览器会自动刷新，不需要反复重启：

- `src/**/*.ts`
- `styles/**/*.css`
- `docs/**/*.md`
- `index.html`

工具链在请求时实时编译 TS 与 CSS，修改后直接看页面效果即可。

### 当前限制

修改**被入口 import 的模块**（例如 `src/html/header.ts`）时，浏览器会刷新，但入口
bundle 仍可能使用缓存，页面不一定显示改动，需要重启一次 `deno task view`。

该问题已提交给 toolkit：

- <https://github.com/funxdata/web-tkit/issues/4>

## 文档站样式

文档网站现在引入两个样式文件：

```html
<link rel="stylesheet" href="./assets/funxui.css">
<link rel="stylesheet" href="./assets/funxdocs.css">
```

- `funxui.css`：最基础的 UI 组件样式（button、input 等）
- `funxdocs.css`：文档站专用样式，包含文档布局工具类与 github-markdown 排版

`funxdocs.css` 的生成方式：

1. `deno task pack styles/styles.css` 生成 `assets/ui_styles_0_0_2.css`；
2. 展开其中的 `@layer utilities`，再与 `assets/markdown.min.css` 合并为
   `assets/funxdocs.css`。

修改 `src/html` 里的布局类或 `styles/` 后，需要重新生成 `funxdocs.css`，否则 Tailwind
工具类不会更新。

另外，文档站外层容器使用 `doc-shell`，不要使用 `containers`，后者与 `funxui.css`
里的组件类同名，会覆盖文档布局。

## 依赖要求

- `@funxdata/toolkit` >= `0.2.23`：修复 Windows 下静态资源 403
- `tailwindcss`：`styles/*.css` 的 `@import "tailwindcss"` 需要项目显式安装
- `marked`：使用本地 `assets/marked.js`，避免实时 bundle 无法解析远程 import

如果 Deno 的最小依赖年龄策略拦截新版本，可执行：

```bash
deno install --minimum-dependency-age 0
```

## 已知问题

| 问题 | 状态 | 链接 |
| --- | --- | --- |
| Windows 下静态资源全部 403（0.1.x 路径判断） | 0.2.23 已修复 | <https://github.com/funxdata/web-tkit/issues/3> |
| 修改被 import 的模块后入口 bundle 缓存不失效 | 待修复 | <https://github.com/funxdata/web-tkit/issues/4> |
