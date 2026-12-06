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

当前文档示例版本：`1.0.6`。

## 2. 文件清单

CDN 路径规则：`webs/stylesheet/<version>/<file>`，与 `dytes.json` 的 `exports`
一一对应（本地 `assets/<file>` → CDN `<file>`）。

| 文件 | 用途 | Content-Type |
| --- | --- | --- |
| `funxui.css` | 设计 token 与 `vg-*` 组件样式 | `text/css; charset=utf-8` |
| `funxicon.css` | 图标字体类（`ic-*`） | `text/css; charset=utf-8` |
| `chat.css` | 聊天类页面样式（按需） | `text/css; charset=utf-8` |
| `icons.woff2` / `icons.woff` / `icons.ttf` / `icons.eot` | `funxicon.css` 引用的字体文件 | `font/woff2` 等 |

`funxicon.css` 使用相对路径 `./icons.woff2` 等加载字体，使用 CDN 时**不要**单独
重命名或移动 CSS；四个字体文件与 CSS 位于同一版本目录。

## 3. 在 HTML 中引入

把 `<version>` 换成第 1 节查到的最新版本：

```html
<!-- 设计 token + 组件样式 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.0.6/funxui.css">
<!-- 图标字体 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.0.6/funxicon.css">
<!-- 聊天类页面（按需） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.0.6/chat.css">
```

主题仍通过根节点 class 切换：

```html
<body class="light">…</body>
<!-- 或 -->
<body class="dark">…</body>
```

## 4. 版本选择

- **生产环境固定版本**：把版本号写死，升级时显式修改 URL。
- 不提供 `latest` 稳定路径；版本化路径内容不可变，适合长期缓存。
- 版本化 CSS 与字体由发布流程写入 `Cache-Control: public, max-age=31536000, immutable`。
- `packages.json` / `dytes.json` 这类索引文件可能被 CDN 缓存最长 8 天，
  自动发现最新版本请使用第 1 节的 GitHub 清单。

## 5. 发布与校验

发布由 tag 触发（也可以在 Actions 里手动 `workflow_dispatch`）：

```bash
# 1. 修改 dytes.json 的 version，例如 1.0.6
# 2. 提交后打 tag
git tag v1.0.6
git push origin v1.0.6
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
curl -sI https://packages.funxdata.com/webs/stylesheet/1.0.6/funxui.css

# 校验内容与 git 一致
git show HEAD:assets/funxui.css | sha256sum
curl -s https://packages.funxdata.com/webs/stylesheet/1.0.6/funxui.css | sha256sum
```

常见问题：

| 现象 | 排查 |
| --- | --- |
| 404 | 版本号是否已发布；tag 与 `dytes.json` 是否一致；Actions 是否成功 |
| 样式不生效，控制台提示 MIME | 响应的 `Content-Type` 是否为 `text/css`；Secrets 是否配置 |
| 字体 404 | `funxicon.css` 是否与 `icons.*` 同目录引用 |
| 摘要不一致 | 是否命中了旧 CDN 缓存；本地是否改过 `assets/` 但未发布 |
| 索引版本落后 | `packages.json` 缓存导致；以 GitHub `dytes.json` 为准 |

## 8. 关联仓库

| 仓库 | 关系 |
| --- | --- |
| [`funxdata/icons`](https://github.com/funxdata/icons) | 图标 SVG 源文件（本仓库 `icons` 子模块）；构建产物为 `assets/funxicon.css` 与 `assets/icons.*` |
| [`funxdata/template`](https://github.com/funxdata/template) | 组件模板独立仓库，不再作为本仓库的子模块 |
