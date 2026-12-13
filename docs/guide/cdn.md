# CDN 使用与发布

本仓库把样式产物按版本发布到 `packages.funxdata.com`。其他仓库不需要 clone 本仓库，
直接引用版本化 CSS 即可。本页同时记录发布、校验和缓存行为。

## 1. 最新版本

| 来源 | 地址 | 说明 |
| --- | --- | --- |
| GitHub 清单（权威） | `https://raw.githubusercontent.com/funxdata/stylesheet/main/dytes.json` | 实时，读取 `version` |
| CDN 索引 | `https://packages.funxdata.com/webs/packages.json` | 有 CDN 缓存（最长 8 天），可能滞后 |

查询最新版本号：

```bash
curl -fsSL https://raw.githubusercontent.com/funxdata/stylesheet/main/dytes.json \
  | node -pe 'JSON.parse(require("fs").readFileSync(0, "utf8")).version'
```

当前文档示例版本：`1.2.10`。

## 2. 文件清单

CDN 路径规则：`webs/stylesheet/<version>/<file>`，与 `dytes.json` 的 `exports`
一一对应（本地 `assets/<file>` → CDN `<file>`）。

| 文件 | 用途 | Content-Type |
| --- | --- | --- |
| `funxui.css` | 最基础的 UI 组件样式（button、input 等） | `text/css; charset=utf-8` |
| `funxdocs.css` | 文档网站专用：布局与 markdown 排版 | `text/css; charset=utf-8` |
| `funxchat.css` | chat 类型模板专用：仅调试/渲染 chat 模板时引入 | `text/css; charset=utf-8` |

业务项目引入 `funxui.css`；文档网站需要同时引入 `funxui.css` 和 `funxdocs.css`；
调试或渲染 chat 类型模板时，再加入 `funxchat.css`。`funxdocs.css` 包含文档站布局与
markdown 排版，`funxchat.css` 包含 chat 模板样式，都不要用于普通业务页面。

> 产物只有这四个（另有可选的 `funxmark.css`）。`funxadmin.css`、`funxpro.css`、
> `funxtpl.css` 等分包**不再发布**（CDN 上均 404），整页模板（app / material / project /
> workspace / setting / dashboard …）的样式已收敛进 `funxui.css` 的 `tpl-*` 语义类，
> 不要再去寻找这些旧包。

图标字体由独立的 dytes `web` 包 [`icons`](https://github.com/funxdata/icons)
提供，包名 `icons`，当前版本 `0.1.2`（156 个图标），class 前缀为 `icon-*`。
本仓库与文档站统一走**本地模式**（见 2.2）：`icons@0.1.1` 起的 CDN 产物
Content-Type 是 `application/octet-stream`，浏览器不会加载（dytes#42）。

### 2.1 icons：CDN 模式

> ⚠️ `icons@0.1.1` / `0.1.2` 的 CDN 产物 Content-Type 是
> `application/octet-stream`（[dytes#42](https://github.com/dytescn/dytes/issues/42)），
> 引入后图标全部空白。修复并重发之前，CDN 模式只能用 `0.1.0`（150 个图标，缺
> `image` / `loading` / `more` / `refresh` / `send` / `stop`）；需要新图标请用 2.2。

```html
<!-- 修复前唯一可用的 CDN 版本 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/icons/0.1.0/ic.css">
```

升级时修改 URL 中的版本号。`ic.css` 与 `ic.woff2` 等字体文件在同一版本目录，
浏览器会自动加载。

### 2.2 icons：本地模式（dytes 安装，本仓库默认）

在 `dytes.json` 中声明依赖（本仓库已配置）：

```json
"dependencies-web": {
  "icons": "0.1.2"
}
```

执行 `dytes install web icons@0.1.2`（或 `dytes update`）后，产物安装在应用根目录
`web/icons/`，页面引用本地文件：

```html
<link rel="stylesheet" href="/web/icons/ic.css">
```

本仓库的 `src/styles.ts` 与 `src/cloudapi/icons.ts` 都读这个本地目录：
`ic.css` 负责字体，`ic.json` 负责图标名单，升级时改 `dytes.json` 后重跑
`dytes install web icons` 即可，无需改代码。

| 对比项 | CDN 模式 | 本地模式 |
| --- | --- | --- |
| 页面引用 | `https://packages.funxdata.com/webs/icons/<version>/ic.css` | `/web/icons/ic.css` |
| 版本管理 | URL 中的版本号 | `dytes.json` / `dytes.lock` |
| 离线可用 | 否 | 是 |
| 适用场景 | 文档站、轻量页面 | 桌面应用、内网部署 |

## 3. 在 HTML 中引入

把 `<version>` 换成第 1 节查到的最新版本：

```html
<!-- 基础 UI 组件 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.10/funxui.css">
<!-- chat 模板专用（仅调试/渲染 chat 模板时引入） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.10/funxchat.css">
<!-- 文档网站专用（业务项目不要引入） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.10/funxdocs.css">
<!-- 图标字体：本地模式见 2.2（CDN 模式受 dytes#42 影响只能用 0.1.0） -->
<link rel="stylesheet" href="/web/icons/ic.css">
```

图标 class 使用 `icon-*` 前缀，例如 `<i class="icon-home"></i>`。图标包的版本
独立于 `stylesheet`，升级时分别修改对应 URL。

主题仍通过根节点 class 切换：

```html
<body class="light">…</body>
<!-- 或 -->
<body class="dark">…</body>
```

## 4. 版本选择

- **生产环境固定版本**：把版本号写死，升级时显式修改 URL。
- 不提供 `latest` 稳定路径；版本化路径内容不可变，适合长期缓存。
- 版本化 CSS 由发布流程写入 `Cache-Control: public, max-age=31536000, immutable`。
- `packages.json` / `dytes.json` 这类索引文件可能被 CDN 缓存最长 8 天，
  自动发现最新版本请使用第 1 节的 GitHub 清单。

## 5. 发布与校验

发布由 tag 触发（也可以在 Actions 里手动 `workflow_dispatch`）：

```bash
# 1. 修改 dytes.json 的 version，例如 1.2.10
# 2. 提交后打 tag
git tag v1.2.10
git push origin v1.2.10
```

Actions 会依次执行：

1. 校验 tag 与 `dytes.json` 版本一致；
2. `dytes publish` 上传产物并更新 `webs/packages.json`；
3. 按扩展名为每个产物重写 `Content-Type` 与缓存头（需要 Secrets，见下）；
4. 从 CDN 逐个校验 HTTP 200、内容 SHA-256 与 `Content-Type`，失败则发布失败；
5. 在 Actions Summary 输出校验表格。

需要在仓库 Secrets 配置又拍云 REST API 操作员：

| Secret | 说明 |
| --- | --- |
| `UPYUN_OPERATOR` | 又拍云操作员用户名 |
| `UPYUN_PASSWORD` | 又拍云操作员密码 |

未配置时发布步骤仍会完成，但会跳过 Content-Type 修正并告警。此时浏览器会拒绝
`application/octet-stream` 的样式表，请配置 Secrets 后重新发布一个新版本。

## 6. 为什么要修正 Content-Type

`dytes publish` 通过又拍云 S3 兼容接口上传时未设置 `Content-Type`，又拍云默认返回
`application/octet-stream`。Chrome / Firefox 对 `<link rel="stylesheet">` 执行严格
MIME 检查，会拒绝应用这种响应。

发布流程在 `dytes publish` 之后使用又拍云 REST API
（`PUT https://v0.api.upyun.com/packages/webs/stylesheet/<version>/<file>`）
按扩展名重新上传并写入 `Content-Type`：`.css → text/css`、`.woff2 → font/woff2`、
`.woff → font/woff`、`.ttf → font/ttf`、`.eot → application/vnd.ms-fontobject`。

## 7. CDN 缓存与排错

已缓存的旧响应不会因为重新上传立即刷新，需要发布新版本（新 URL）或刷新 CDN。

```bash
# 检查状态、类型与缓存头
curl -sI https://packages.funxdata.com/webs/stylesheet/1.2.10/funxui.css

# 校验内容与 git 一致
git show HEAD:assets/funxui.css | sha256sum
curl -s https://packages.funxdata.com/webs/stylesheet/1.2.10/funxui.css | sha256sum
```

常见问题：

| 现象 | 排查 |
| --- | --- |
| 404 | 版本号是否已发布；tag 与 `dytes.json` 是否一致；Actions 是否成功 |
| 样式不生效，控制台提示 MIME | 响应的 `Content-Type` 是否为 `text/css`；Secrets 是否配置 |
| 摘要不一致 | 是否命中了旧 CDN 缓存；本地是否改过 `assets/` 但未发布 |
| 索引版本落后 | `packages.json` 缓存导致；以 GitHub `dytes.json` 为准 |

## 8. 关联仓库

| 仓库 | 关系 |
| --- | --- |
| [`funxdata/icons`](https://github.com/funxdata/icons) | 图标 SVG 源文件与图标字体样式（独立仓库）；本仓库不再发布 `funxicon.css` 与 `icons.*` |
| [`funxdata/template`](https://github.com/funxdata/template) | 组件模板独立仓库，不再作为本仓库的子模块 |
