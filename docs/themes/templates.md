# 页面模板（templates）

本页汇总从 `vango-ui` 迁移过来的页面模板。这些模板的样式源文件仍在
`D:\codes\gitee\ui\vango-ui\styles\templa`、`styles\web`、`styles\app`，
**尚未并入本仓库的 `styles/`**，这里先记录结构、特征与迁移状态。

## 模板清单

| 模板 | 来源文件 | 特征 | 状态 |
| --- | --- | --- | --- |
| 模板一 | `styles/templa/templa_1.less` | 深色页面（`.templa-page`，背景 `#1C2021`），隐藏滚动条 | 待迁移 |
| 模板二 | `styles/templa/templa_2.less` | 参数化样式（`#parameter_style`），红色标题 `#DB3A2F` | 待迁移 |
| 模板三 | `styles/templa/templa_3.less` | 绿色主题（`.templa3-page`，`#7DAB2C`），浅灰底 `#F7F7F7` | 待迁移 |
| 模板四 | `styles/templa/templa_4.less` | 双列网格（`.templa4-page` / `.div-row` / `.div-col-6`），粘性页头 | 待迁移 |
| 模板五 | `styles/templa/templa_5.less` | 橙色主题变量（`--tempal5-color-1: #F69F24`），白底卡片 + 阴影 | 待迁移 |
| 模板六 | `styles/templa/templa_6.less` | 蓝色主题（`--tempal6-color-1: #00567C`），带 banner 背景图 | 待迁移 |
| 官网 | `styles/web/index.less` | `--web-*` 变量体系，品牌色 `#13c483`，大字号营销版式 | 待迁移 |
| 应用外壳 | `styles/app/*.less` | `.vg-app-header` 固定页头、登录页、标签栏、body 背景 | 待迁移 |

> 注意：模板五、六的类名在源文件里写作 `.vg-tempal5`、`.vg-tempal6`（`tempal` 为历史拼写），
> 迁移时建议统一改为 `.vg-templa5`、`.vg-templa6`，并保留旧类名做过渡。

## 结构参考（Pico / Pure / Bootstrap）

模板结构不必从零设计，三家框架的骨架可以直接对照：

| 我们的模板 | 参考框架做法 | 可借鉴点 |
| --- | --- | --- |
| 模板一（深色页面） | Pico 的 `header / main / footer` landmarks + `container` | 骨架用语义标签，内容区一个 `container` 收口 |
| 模板二（参数化） | Bootstrap 的 `container` + `row/col` | 参数只控制视觉，结构固定 |
| 模板三（绿色主题） | Pico 的 CSS 变量主题 | 只覆盖 `--*` 变量，不复制规则 |
| 模板四（双列网格） | Pure 的 `pure-g` / `pure-u-*` | 双列用网格类，不写死百分比 |
| 模板五（橙色卡片） | Bootstrap 的 `.card` + `.row` | 卡片与网格解耦，卡片可复用 |
| 模板六（蓝色 banner） | Bootstrap 的 `.ratio` + 背景图 | banner 固定比例，避免布局跳动 |

> 文档链接：Pico <https://picocss.com/docs/landmarks-section>、
> Pure <https://purecss.io/grids/>、
> Bootstrap <https://getbootstrap.com/docs/5.3/layout/grid/>。

## 结构共性

6 套模板共享同一套骨架，只是视觉变量不同：

```
页面容器（.templa*-page）
├── 页头（header / -header）
├── 内容区（main / 网格容器）
│   ├── 卡片 / 列表 / 表单
│   └── 分页 / 操作条
└── 底部（可选）
```

迁移到本仓库时，建议按主题的方式组织：

```
styles/themes/templates/
├── templa-1.scss   // 只放变量与差异化规则
├── templa-2.scss
├── ...
└── index.scss      // @use 汇总
```

## 迁移建议

1. 先把 6 套模板的**变量**（主色、背景、字号、圆角）抽成 `--templa-*` 变量，样式规则复用现有组件
2. `#parameter_style` 这类 less mixin 改为 scss `@mixin`
3. `#flex.row()` / `#position(...)` / `#funFont(...)` 等 less 命名空间混入，映射到 `styles/base/mixins/*`
4. 官网与应用外壳优先级最低，先迁移模板一至模板六
5. 每套模板迁移后，在 `/themes` 下补一篇对应文档（含截图与使用方式）

## 相关文档

- 主题机制：`/themes/home`
- 文档框架：`/themes/doc`
- 页头 / 侧栏 / 主内容：`/comps/header`、`/comps/aside`、`/comps/main`
