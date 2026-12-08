# base

基础样式目录：颜色/字号 token、mixins、theme，以及布局和动画基础。

当前包含：

- `color.css` / `fonts.css`：颜色和字号 token
- `mixins.scss` / `mixins-*.scss`：SCSS 混合与变量
- `mixins-_utility.scss`：原子类 mixin，与 `layout-type.scss` 的类共用声明
- `theme.scss`：基础主题变量
- `layout-*.scss`：布局基础
- `animation-*.scss`：动画基础

`themes/` 只保留 light/dark 主题差异和 chat 模板入口。
