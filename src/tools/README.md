# src/tools

开发 CSS 样式库时复用的工具函数，不参与文档站运行。

当前包含：

- `css.ts`：PostCSS 构建，展开入口的 `@import`
- `sass.ts`：SCSS 编译，样式源文件统一使用 SCSS
- `gen_utility.ts`：从 `layout-type.scss` 的原子类生成 `mixins-_utility.scss`（`deno task gen:utility`，`--check` 用于校验同步）
- `sync_issues.ts`：把 GitHub 上 open 的 issue 同步到本地 `issues/` 并维护索引（`deno task issues:sync`，`--dry-run` 只预览）
- 组件样式由 `src/dev.ts` 按需实时编译，不再提供单组件预构建脚本

后续可以继续放：

- 产物 class/变量检查
- 产物大小、SHA、入口依赖树统计
