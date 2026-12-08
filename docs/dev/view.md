# 开发服务器（deno task view）

## 启动

```bash
deno task view
# 指定端口
PORT=9000 deno task view
```

默认监听 `0.0.0.0:8864`，局域网可通过 `http://<本机IP>:8864` 访问。

## 调试模式与热刷新

`deno task view` 是常驻调试服务器，只有以下路径的改动会触发浏览器刷新：

- `src/**/*.ts`
- `styles/**/*.scss`
- `docs/**/*.md`
- `index.html`、`developer.html`

其他文件（`issues/**`、`assets/*.css` 等）变化不会刷新页面。toolkit 的 watcher 仍负责
TS 实时编译缓存与 SCSS 缓存失效，页面刷新由 `src/dev.ts` 自己的白名单 watcher 广播；
样式缓存也只失效依赖变化文件的入口，不会全量重编译。

### 当前限制

修改**被入口 import 的模块**（例如 `src/html/header.ts`）时，浏览器会刷新，但入口
bundle 仍可能使用缓存，页面不一定显示改动，需要重启一次 `deno task view`。

该问题已提交给 toolkit：

- <https://github.com/funxdata/web-tkit/issues/4>

## 文档站样式

线上入口 `index.html` 引用构建产物：

```html
<!-- Markdown 渲染样式（独立产物，可单独引入） -->
<link rel="stylesheet" href="./assets/funxmark.css">
<link rel="stylesheet" href="./assets/funxui.css">
<link rel="stylesheet" href="./assets/funxdocs.css">
```

开发入口 `view.html` 引用 SCSS 源，由 `src/dev.ts` 实时编译：

```html
<link rel="stylesheet" href="./styles/funxmark.scss">
<link rel="stylesheet" href="./styles/funxui.scss">
<link rel="stylesheet" href="./styles/funxdocs.scss">
```

- `assets/funxmark.css` / `styles/funxmark.scss`：Markdown 渲染样式（token 化、跟随 light/dark），可单独引入到其他项目
- `assets/funxui.css` / `styles/funxui.scss`：最基础的 UI 组件样式（button、input 等）
- `assets/funxdocs.css` / `styles/funxdocs.scss`：文档站布局与基础/主题样式

`assets/*.css` 由 `deno task build:*` 生成；`deno task view` 访问 `/` 时返回 `view.html`。
模板样式按需加载：访问 `/view.html?tpl=chat` 会追加 `styles/funxchat.scss`。

另外，文档站外层容器使用 `doc-shell`，不要使用 `containers`，后者与 `funxui.css`
里的组件类同名，会覆盖文档布局。

## 模板样式测试（developer.html）

`developer.html` + `src/developer.ts` 用于测试 `@funxdata/template` 的每个页面模板：

```bash
deno task dev
# 自动打开 http://127.0.0.1:8864/developer.html（--no-open 可关闭）
```

页面左侧列出 `app / material / project / workspace / setting / docs / chat`，
每个模板对应 `src/developer/` 下的一个文件，右侧渲染该模板的实际结构。

组件模块（Button、Input、Card 等）只加载自己的样式，例如 Button 只请求
`styles/element/button.scss`，由开发服务器实时编译返回，不会加载整份 `funxui.css`。

`deno task dev` 不再预构建：打开哪个模块就编译哪个 `.scss`，改完保存即生效。
`assets/` 下只保留发布产物（`funxui.css`、`funxchat.css`、`funxdocs.css`）。

## 文档预览

`docs/ele/*.md`、`docs/comps/*.md`、`docs/guide/*.md`、`docs/themes/*.md`
中的 `html` 代码块会由 `src/rout/ui_route.ts` 自动渲染成
`.doc-preview` 预览，文档站只需要 `funxui.css` + `funxdocs.css`。

## 样式构建

通用构建命令：

```bash
deno task build <入口.css> <输出.css>

# 常用入口
deno task build:funxui    # styles/funxui.scss -> assets/funxui.css
deno task build:funxchat  # styles/funxchat.scss -> assets/funxchat.css
deno task build:funxdocs  # styles/funxdocs.scss -> assets/funxdocs.css
```

构建会先编译 SCSS，再交给 PostCSS（postcss-import / autoprefixer / cssnano）处理并压缩，入口和产物都由参数显式指定。

## 依赖要求

- `@funxdata/toolkit` >= `0.2.23`：修复 Windows 下静态资源 403
- `postcss` / `postcss-import` / `autoprefixer` / `cssnano`：构建时的 PostCSS 处理链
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
