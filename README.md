### funxdata stylesheet

funxdata 样式库。本仓库只维护样式产物，不包含子模块；图标源文件与图标字体由
[`funxdata/icons`](https://github.com/funxdata/icons) 独立维护，组件模板在
[`funxdata/template`](https://github.com/funxdata/template) 独立维护。

#### 在其他仓库使用（CDN）

样式按版本发布到 CDN，其他仓库直接引用版本化地址。业务项目引入 `funxui.css`；
文档网站再额外引入 `funxdocs.css`；调试或渲染 chat 类型模板时再加 `funxchat.css`：

```html
<!-- 基础 UI 组件（button、input 等） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.14/funxui.css">
<!-- chat 模板专用：仅调试/渲染 chat 模板时引入 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.14/funxchat.css">
<!-- 文档网站专用：布局 + markdown 排版 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.14/funxdocs.css">
```

图标字体由独立的 `icons` web 包提供（当前 `0.1.2`，156 个图标）。本仓库与文档站
默认走本地模式：`dytes.json` 声明 `dependencies-web.icons` 后执行
`dytes install web icons`，产物落在 `web/icons/`，页面引用 `/web/icons/ic.css`。
CDN 模式仍可用，但 `0.1.1` 起的产物 Content-Type 异常（dytes#42），只能用 `0.1.0`。
详见 [`docs/guide/usage.md`](./docs/guide/usage.md)。

* 最新版本号以仓库根目录 [`dytes.json`](./dytes.json) 的 `version` 为准（GitHub 实时）；
  CDN 索引 `https://packages.funxdata.com/webs/packages.json` 有缓存，可能滞后。
* 完整文件清单、版本发现方式、缓存说明与排错：见 [`docs/guide/cdn.md`](./docs/guide/cdn.md)。

#### 相关环境

* 安装 deno

```
mac: curl -fsSL https://deno.land/install.sh | sh
windows: irm https://deno.land/install.ps1 | iex
```

* 下载

```
https://github.com/funxdata/stylesheet.git
```

#### 运行与开发

样式开发依赖 `@funxdata/template`，可直接导入页面模板：

```ts
import { app_tpl } from "@funxdata/template/uitpl";
```

首次安装如果被 Deno 的最小依赖年龄策略拦截，可执行：

```bash
deno install --minimum-dependency-age 0
```

* 启动服务（`src/dev.ts`：按请求实时编译 `styles/**/*.scss`，支持热刷新）

```
  deno task view
```

* 开发调试：`deno task view` 启动后打开 `http://127.0.0.1:8864/`，样式由 `src/styles.ts` 按需加载，
  每个模块只加载自己的 `styles/**/*.scss` 并实时编译

* 通用样式构建：`deno task build <入口.css> <输出.css>`

* 调试模式说明（热刷新、已知问题）：[`docs/dev/view.md`](./docs/dev/view.md)

* 样式库架构与改进建议：[`docs/dev/styles.md`](./docs/dev/styles.md)

* SCSS 架构与文件关系：[`docs/dev/scss-architecture.md`](./docs/dev/scss-architecture.md)

#### 发布

发布由 tag 触发，GitHub Actions 会同步到 CDN、修正 `Content-Type` 并校验产物可访问：

```
git tag v1.2.14
git push origin v1.2.14
```

发布前需要把 `dytes.json` 的 `version` 与 tag 保持一致。详见
[`docs/guide/cdn.md`](./docs/guide/cdn.md#5-发布与校验)。

#### 目录介绍

* assets 网站运行文件与发布产物（`funxui.css`、`funxdocs.css`、`funxchat.css`）

* docs 文档目录，CDN 使用说明见 `docs/guide/cdn.md`

* styles 核心样式源文件目录

* src 文档站的核心运行文件

#### 相关

* figma 文件地址

```
https://www.figma.com/design/LsMvdhBhbRP6xEZauOO3jJ/ui

```

#### 贡献者
