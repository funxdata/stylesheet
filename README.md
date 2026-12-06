### funxdata stylesheet

funxdata 样式与图标字体库。本仓库只维护样式产物；图标源文件来自 `icons` 子模块，
组件模板在独立的 [`funxdata/template`](https://github.com/funxdata/template) 仓库。

#### 在其他仓库使用（CDN）

样式按版本发布到 CDN，其他仓库直接引用版本化地址：

```html
<!-- 设计 token + 组件样式 -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.0.6/funxui.css">
<!-- 图标字体（字体文件由 funxicon.css 相对路径自动加载） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.0.6/funxicon.css">
<!-- 聊天类页面样式（按需） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.0.6/chat.css">
```

* 最新版本号以仓库根目录 [`dytes.json`](./dytes.json) 的 `version` 为准（GitHub 实时）；
  CDN 索引 `https://packages.funxdata.com/webs/packages.json` 有缓存，可能滞后。
* 完整文件清单、版本发现方式、缓存说明与排错：见 [`docs/ui/cdn.md`](./docs/ui/cdn.md)。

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

* 下载图标子模块

```
git submodule update --init icons
```

#### 运行与开发

* 启动服务

```
  deno task view
```

#### 发布

发布由 tag 触发，GitHub Actions 会同步到 CDN、修正 `Content-Type` 并校验产物可访问：

```
git tag v1.0.6
git push origin v1.0.6
```

发布前需要把 `dytes.json` 的 `version` 与 tag 保持一致。详见
[`docs/ui/cdn.md`](./docs/ui/cdn.md#5-发布与校验)。

#### 目录介绍

* assets 网站运行文件与发布产物（css、图标字体）

* docs 文档目录，CDN 使用说明见 `docs/ui/cdn.md`

* styles 核心样式源文件目录

* src 文档站的核心运行文件

* icons 图标源文件子模块，构建后产物为 `assets/funxicon.css` 与 `assets/icons.*`

#### 相关

* figma 文件地址

```
https://www.figma.com/design/LsMvdhBhbRP6xEZauOO3jJ/ui

```

#### 贡献者
