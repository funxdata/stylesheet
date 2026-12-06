# components

基础 UI 组件样式目录，迁移中。

目标分类（参考 vango-ui）：

```text
components/
├── element/     # button、icon、text、image
├── form/        # input、select、checkbox、table
├── data/        # card、list、pagination
├── feedback/    # dialog、message、loading
├── layout/      # container、flex、grid
├── nav/         # menu、tabs、breadcrumbs
└── animation/
```

约定：

- 只放通用组件样式，不放页面/tpl 样式
- 每个组件一个文件，文件名与组件名一致
- 组件只依赖 `tokens/` 和 `base/`，不依赖具体 tpl
- 迁移时优先处理 button、input、table 等高频组件
