# SCSS 架构与文件关系

说明 `styles/` 下的入口、开发时的实时编译、发布构建，以及 developer 按模块调试的关系。

## 1. 入口层（发布产物）

三个入口文件，各自对应一个对外发布的 CSS：

```
styles/funxui.scss     → assets/funxui.css     基础 UI 组件库
styles/funxchat.scss   → assets/funxchat.css   chat 模板样式
styles/funxdocs.scss   → assets/funxdocs.css   文档站样式
```

### funxui.scss

基础 UI 组件库入口，最终会聚合：

```
styles/base/        变量（color/fonts）、mixins、theme、layout-*、animation-*
styles/element/     button、icon、text、images
styles/components/  input、card、dialog、tabs 等复合组件
```

当前状态：已切换为组合式结构（2026-12-07）。历史迁移基线中仍在用的规则已迁入：

- `.vg-*` 补充规则 → `styles/components/legacy-vg.scss`
- 关键帧等全局补充 → `styles/base/legacy-extra.scss`

历史业务类（`pages`、`resource`、`shida`、`back`、`del_comment` 等约 530 条规则）已确认废弃并移除，
迁移已于 2026-12-07 完成，发布产物与迁移前做了选择器级对比。

### funxchat.scss

chat 模板入口，聚合 `styles/themes/chat-app.scss` 与 `chat-legacy.scss`；
chat 模板用到的工具类（`.chat-list`、`.chat-icon` 等）在 `chat-app.scss` 中以原生 CSS 定义。

### funxdocs.scss

文档站入口，聚合 `styles/base/docs.scss` 与 `styles/themes/light.scss`、`dark.scss`（按 `.light` / `.dark` 作用域展开）；布局使用 `styles/base/docs.scss` 中的 `.doc-*` 原生类。

## 2. 开发层（实时编译）

`deno task view` 与 `deno task dev` 都启动 `src/dev.ts`：

```
deno task view  →  src/dev.ts                          默认打开 /
deno task dev   →  src/dev.ts --open-path /developer.html
```

`src/dev.ts` 在 toolkit 的 view 之上加了一层 SCSS 编译：

- 请求 `/styles/**.scss` → 按组件/入口规则实时编译成 CSS
  - 组件（`element/`、`components/`、`base/layout-*`、`base/animation-*`）：自动注入 `mixins` + `theme`
  - 入口（`funxui` / `funxchat` / `funxdocs` 等）：直接返回 Sass 编译结果
- 请求 `/assets/funxui.css`、`/assets/funxchat.css`、`/assets/funxdocs.css` → 映射回 `styles/*.scss` 实时编译
- 其余请求（`.ts` 实时编译、静态文件、`/live` 热刷新）交给 toolkit 的 `ReqHandler`
- 文件变化时只失效依赖它的入口缓存；`styles/`、`src/`、`docs/`、`index.html`、`developer.html` 的改动会触发浏览器刷新

### view 页面

- 线上入口 `index.html`：引用构建产物 `assets/funxmark.css`、`assets/funxui.css`、`assets/funxdocs.css`、`assets/funxchat.css`（按需）
- 开发入口 `view.html`：引用 `styles/funxui.scss`、`styles/funxdocs.scss`，由 `src/dev.ts` 实时编译

`deno task view` 访问 `/` 时返回 `view.html` 并注入 LiveReload；`?tpl=chat` 会按需追加 `styles/funxchat.scss`。

### dev 页面（developer.html）

`developer.html` 是逐模板/逐组件的样式测试页：

- 页面模板（app/material/project/...）：加载 `funxui`，chat 模板再追加 `funxchat`
- 组件模块（button/input/card/...）：只加载该模块对应的 `styles/**/*.scss`，用到哪个编译哪个

模块清单在 `src/developer/modules.ts`，每项包含：

```ts
{ id, title, description, css: "styles/components/xxx.scss", html }
```

新增组件测试时：在 `modules.ts` 增加一条，`html` 写该组件的实际结构即可。

## 3. 发布层（打包压缩）

`deno.json` 中的构建任务：

```
deno task build:funxui    styles/funxui.scss   → assets/funxui.css
deno task build:funxchat  styles/funxchat.scss → assets/funxchat.css
deno task build:funxdocs  styles/funxdocs.scss → assets/funxdocs.css
```

链路：`src/build.ts` → `src/tools/css.ts` → `compileScss`（Sass）→ PostCSS（postcss-import + autoprefixer + cssnano）→ `assets/*.css`。

发布产物按版本上传 CDN，供其他项目通过 `<link>` 引用。

## 4. 按需加载的扩展方向

- **模板测试**：view 目前加载 `funxui` + `funxdocs`；后续增加 chat 主版面或其他模板测试时，按页面需要追加 `funxchat.scss` 或对应模板入口。
- **组件测试**：dev 已做到“用到 slider 就加载 slider.scss，用到 nav 就加载 nav.scss”，只需在 `modules.ts` 补齐模块。
- 组件清单与 `styles/components/` 的对应关系见 `issues/012-developer-模块覆盖与-template-issue-流程.md`。

## 5. 与 @funxdata/template 的关系

`developer.html` 的组件示例与页面模板结构来自 `@funxdata/template`：

- 样式问题（声明、变量、层叠）在 `styles/` 修；
- 模板结构、组件约定、插槽/属性问题属于 template 库，向
  <https://github.com/funxdata/template/issues> 提交；
- developer 页面提供“反馈模板问题”入口，点击会带上当前模块信息预填 issue。
