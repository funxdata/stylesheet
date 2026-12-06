# components

复合组件样式目录，扁平存放，不建子目录，源文件统一为 SCSS。

包含 input、textarea、checkbox、radio、switch、table、card、dialog、message、
tabs、breadcrumbs、dropdown、nav、loading 等组件。

- 基础元素（button、icon、text、images）在 `styles/element/`
- 基础变量/mixins/layout/animation 在 `styles/base/`
- `deno task dev` 按模块实时编译对应 `.scss`，不生成预构建产物
