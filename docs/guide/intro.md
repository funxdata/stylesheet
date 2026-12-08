# Piksel UI 介绍

Piksel UI 是 funxdata 的前端设计语言与组件样式集合，面向中后台、设计工具和聊天类产品。
它由三层组成：

| 层 | 位置 | 作用 |
| --- | --- | --- |
| 设计 token | `stylesheet/styles/base/color.scss`、`fonts.css` | 颜色、字号等基础变量 |
| 组件样式 | `funxui.css`（基础 UI 组件） | `vg-*`、`btn-*` 等控件；`icon-*` 图标字体由 [`@funxdata/icons`](https://github.com/funxdata/icons) 提供 |
| chat 模板样式 | `funxchat.css` | chat 类型模板专用，仅调试/渲染 chat 模板时引入 |
| 文档样式 | `funxdocs.css` | 文档网站专用：布局与 markdown 排版，业务项目不需要 |
| 页面结构 | [`@funxdata/template`](https://github.com/funxdata/template) | `tpl-*` 页面骨架，独立仓库维护 |

`funxui.css` 是最基础的 UI 组件样式，主要覆盖 button、input 等基础控件；
`funxchat.css` 只服务于 chat 类型模板，`funxdocs.css` 只服务于文档网站。

## 设计原则

- **结构、样式、业务分离**：页面结构在 template，视觉在 styles，业务项目只关心数据和事件。
- **token 优先**：颜色与字号通过 CSS 变量引用，不在业务代码里写死色值。
- **静态优先**：布局不引入动画；动效由业务按需添加。
- **渐进使用**：可以只用 token，也可以叠加 `vg-*` 控件和 `tpl-*` 页面骨架。

## 浏览器支持

使用现代 CSS（`color-mix()`、`aspect-ratio`、`clamp()`、`:focus-within`），
建议 Chrome / Edge 100+、Safari 15.4+。

## 相关入口

- 安装与使用：[`usage.md`](./usage.md)
- CDN 使用与发布：[`cdn.md`](./cdn.md)
- 颜色：[`color.md`](../ele/color.md)
- 按钮：[`buttons.md`](../ele/buttons.md)
- 排版：[`typography.md`](../ele/typography.md)
