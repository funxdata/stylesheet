# 012 附属：待向 template 提交的 issue 清单

- 关联：`issues/012-developer-模块覆盖与-template-issue-流程.md`
- 目标仓库：<https://github.com/funxdata/template/issues>
- 状态：已完成（template 0.1.16 已实现全部 19 个组件模板；本仓库样式与文档已对齐）
- 参考资料：Pico CSS、Pure CSS、Bootstrap（见「参考框架对照」）

## 样式补齐状态（2026-12）

参考三家框架补齐了薄弱的组件样式（`styles/` 源码直接增加）：

| 组件 | 样式源 | 状态 |
| --- | --- | --- |
| accordion | `styles/components/accordion.scss` | ✅ 补禁用态、圆角、内容内边距 |
| drawer | `styles/components/drawer.scss` | ✅ 补左右位置、尺寸、头尾固定 |
| footer | `styles/components/footer.scss` | ✅ 从注释恢复为完整页脚 |
| frame-manager | `styles/components/frame-manager.scss` | ✅ 补三段式容器 |
| label | `styles/components/label.scss` | ✅ 补基础标签、必填星号、禁用态 |
| main | `styles/components/main.scss` | ✅ 补窄屏留白 |
| menus | `styles/components/menus.scss` | ✅ 补水平变体、分组标题、禁用项 |
| message | `styles/components/message.scss` | ✅ 补图标/文本/关闭、底部位置 |
| model3d | `styles/components/model3d.scss` | ✅ 补固定比例、加载/降级占位 |
| module | `styles/components/module.scss` | ✅ 补内容区与按钮区布局 |
| open-folder | `styles/components/open-folder.scss` | ✅ 补列表滚动、文件项、空态 |
| tooltip | `styles/components/tooltip.scss` | ✅ 补右侧方向、多行文本 |
| icon | `styles/element/icon.scss` | ✅ 补尺寸类与旋转动画 |

原本已足够完整、未改动的：`avatar`、`dropdown`、`header`、`progress`、`video`、`images`。

模板结构层面的差异（div 结构、插槽）已在 `@funxdata/template@0.1.16` 中实现；
本仓库已按模板输出补齐 class 契约（dropdown 分隔线、header actions、module steps、
model3d poster、progress circle text、avatar bg、image preview hidden）并同步文档示例。

每个条目写清：组件、样式源、关键 class、建议模板名、与现有模板的关系、**参考实现**。
`0.1.16` 发布后已按模板输出核对本仓库样式与文档，并用 `deno task view` 验证。

---

## 参考框架对照

三家框架的定位不同，但组件契约可以互相印证：

| 框架 | 定位 | 最值得借鉴的部分 |
| --- | --- | --- |
| [Pico CSS](https://picocss.com/docs) | 语义化 HTML，class-less | 用原生标签承载交互（`details/summary` 做折叠、`dialog` 做弹窗、`header/main/footer` 做骨架）；CSS 变量主题；表单用原生控件 |
| [Pure CSS](https://purecss.io/) | 轻量模块化 | 最小 class 契约：grid、menus（含下拉）、forms、tables；非响应式/响应式双版本思路 |
| [Bootstrap](https://getbootstrap.com/docs/5.3/components/) | 组件最全 | 完整 class 契约（accordion / dropdown / offcanvas / modal / toast / navbar）、`aria-*` 状态、断点与容器体系 |

**三家一致的原则**（提交 template issue 时按这些写结构）：

1. 结构用语义标签，class 只作样式钩子，不要用 `div` 堆出交互；
2. 状态双表达：class（如 `select`）+ `aria-*`（`aria-expanded` / `aria-current` / `aria-selected` / `aria-disabled`）；
3. 组件三段式：**容器**（定位/遮罩）+ **触发**（按钮/输入）+ **内容**（面板/列表）；
4. 主题只覆盖变量，不改结构；
5. 依赖父级布局的组件（header/aside/main/footer/frame）需要最小容器示例。

---

## 组件（17）

> 当前状态：17 个组件的样式源均已存在，`@funxdata/template@0.1.16` 已提供对应模板；
> 本文档保留结构契约与参考实现，便于后续核对。

### 1. accordion（手风琴）
- 状态：已提交（[#2](https://github.com/funxdata/template/issues/2)）

- 样式源：`styles/components/accordion.scss`
- 关键 class：`vg-accordion`、`vg-accordion-li`、`vg-accordion-title`、`vg-accordion-content`、`.select`
- 建议模板：`tpl_accordion`（列表 + 展开项）
- 参考实现：
  - Pico：`<details><summary>` 原生折叠，零 JS；<https://picocss.com/docs/accordion>
  - Bootstrap：`.accordion` / `.accordion-item` / `.accordion-button[aria-expanded]` / `.accordion-collapse`；<https://getbootstrap.com/docs/5.3/components/accordion/>
- 备注：展开态依赖 `.select`，模板需要输出该 class 与内容插槽；建议同时输出 `aria-expanded`。

### 2. avatar（头像）
- 状态：已提交（[#3](https://github.com/funxdata/template/issues/3)）

- 样式源：`styles/components/avatar.scss`
- 关键 class：`vg-avatar`、`vg-avatar-bg`、`avatar-size-*`
- 建议模板：`tpl_avatar`（图片/文字 + 尺寸参数）
- 参考实现：
  - Bootstrap：`.rounded-circle` + `.img-fluid` 的图片用法；<https://getbootstrap.com/docs/5.3/content/images/>
- 备注：尺寸类较多，模板用 `size` 参数映射；文字头像需要固定宽高比与居中。

### 3. drawer（抽屉）
- 状态：已提交（[#4](https://github.com/funxdata/template/issues/4)）

- 样式源：`styles/components/drawer.scss`
- 关键 class：`vg-drawers`
- 建议模板：`tpl_drawer`（遮罩 + 内容容器）
- 参考实现：
  - Bootstrap：`.offcanvas` / `.offcanvas-start` / `.offcanvas-end`，带 `aria-modal`、`tabindex="-1"`；<https://getbootstrap.com/docs/5.3/components/offcanvas/>
  - Pico：`<dialog>` 原生模态；<https://picocss.com/docs/modal>
- 备注：与 `tpl_dialog_*` 结构接近，可复用遮罩与关闭按钮；需要区分「对话框（中断）」与「抽屉（侧边持续编辑）」。

### 4. dropdown（下拉）
- 状态：已提交（[#5](https://github.com/funxdata/template/issues/5)）

- 样式源：`styles/components/dropdown.scss`
- 关键 class：`vg-dropdown`、`dropdowns-header`、`dropdowns-btn`、`dropdowns-value`、`deletetxt`、`.select`、`.disabled`
- 建议模板：`tpl_dropdown`（触发器 + 菜单项）
- 参考实现：
  - Pico：`<details>` 包 `role="menu"` 的列表；<https://picocss.com/docs/dropdown>
  - Pure：`.pure-menu` + `.pure-menu-has-children`；<https://purecss.io/menus/>
  - Bootstrap：`.dropdown` / `.dropdown-toggle[aria-expanded]` / `.dropdown-menu` / `.dropdown-item`；<https://getbootstrap.com/docs/5.3/components/dropdowns/>
- 备注：template 已有 `select_option`，可参考其选项结构；`deletetxt` 对应危险操作项，需要分隔线。

### 5. footer（页脚）
- 状态：已提交（[#6](https://github.com/funxdata/template/issues/6)）

- 样式源：`styles/components/footer.scss`
- 关键 class：`vg-footer`
- 建议模板：`tpl_footer`
- 参考实现：
  - Pico：`<footer>` 作为 landmark，与 `header/main` 同层级；<https://picocss.com/docs/landmarks-section>
  - Bootstrap：navbar 的 fixed-bottom 用法可作参考；<https://getbootstrap.com/docs/5.3/components/navbar/>
- 备注：与 `tpl_page_header` 配套，属于页面骨架的一部分；当前 `footer.scss` 规则被注释，模板可先只约定结构。

### 6. frame-manager（框架管理）
- 状态：已提交（[#7](https://github.com/funxdata/template/issues/7)）

- 样式源：`styles/components/frame-manager.scss`
- 关键 class：`vg-module-steps`
- 建议模板：`tpl_frame_manager`
- 参考实现：
  - Bootstrap：`container` + `row`/`col` 的页面骨架；<https://getbootstrap.com/docs/5.3/layout/grid/>
  - Pico：`container` 与 landmarks；<https://picocss.com/docs/container>
- 备注：与 `module` 共用 `vg-module-steps`，建议合并设计（步骤条 + 框架容器）；该文件目前是空规则，先定结构再补样式。

### 7. header（页头）
- 状态：已提交（[#8](https://github.com/funxdata/template/issues/8)）

- 样式源：`styles/components/header.scss`
- 关键 class：`vg-headers-doc`、`.logo`、`.name`、`.nav`、`vg-headers-preview-*`
- 建议模板：扩展已有的 `tpl_page_header`
- 参考实现：
  - Pico：`<header>` landmark + `nav`；<https://picocss.com/docs/landmarks-section>
  - Bootstrap：`.navbar` / `.navbar-brand` / `.navbar-nav` / `.navbar-toggler[aria-expanded]`；<https://getbootstrap.com/docs/5.3/components/navbar/>
- 备注：`tpl_page_header` 目前内容为空/待确认，需要标题、导航、右侧操作插槽；移动端菜单需要 `aria-expanded` 与遮罩。

### 8. label（标签）
- 状态：已提交（[#9](https://github.com/funxdata/template/issues/9)）

- 样式源：`styles/components/label.scss`
- 关键 class：`vg-label`、`vg-label-strong`、`on-strong`
- 建议模板：`tpl_label`
- 参考实现：
  - Pico：表单原生 `<label>` 关联；<https://picocss.com/docs/forms>
  - Bootstrap：`.form-label` / `.form-text`；<https://getbootstrap.com/docs/5.3/forms/overview/>
- 备注：`strong` 形态可作为参数；标签必须通过 `for` 关联输入框。

### 9. main（主内容区）
- 状态：已提交（[#10](https://github.com/funxdata/template/issues/10)）

- 样式源：`styles/components/main.scss`
- 关键 class：`vg-main-doc`、`vg-mains`
- 建议模板：`tpl_main`
- 参考实现：
  - Pico：`<main>` landmark + `container`；<https://picocss.com/docs/landmarks-section>
  - Bootstrap：`.container` / `.container-fluid`；<https://getbootstrap.com/docs/5.3/layout/containers/>
- 备注：页面骨架容器，和 header/footer 一起使用；滚动只保留一层。

### 10. menus（菜单）
- 状态：已提交（[#11](https://github.com/funxdata/template/issues/11)）

- 样式源：`styles/components/menus.scss`
- 关键 class：`vg-menus`、`menus-bars`、`.select`、`icons`、`text`
- 建议模板：`tpl_menus`
- 参考实现：
  - Pure：`.pure-menu` / `.pure-menu-item` / `.pure-menu-selected` / `.pure-menu-vertical`；<https://purecss.io/menus/>
  - Bootstrap：`.nav` / `.nav-link.active` / `.nav-item`；<https://getbootstrap.com/docs/5.3/components/navs-tabs/>
- 备注：可复用 `tpl_app_aside` 的菜单项结构；选中项加 `aria-current="page"`。

### 11. message（消息提示）
- 状态：已提交（[#12](https://github.com/funxdata/template/issues/12)）

- 样式源：`styles/components/message.scss`
- 关键 class：`vg-message`、`message-success`、`message-warn`、`message-error`、`message-info`、`message-size-lg`
- 建议模板：`tpl_message`
- 参考实现：
  - Bootstrap：`.alert` / `.alert-success` / `.alert-warning` / `.alert-danger` / `.alert-info`，带 `role="alert"`；<https://getbootstrap.com/docs/5.3/components/alerts/>
  - Bootstrap Toast：`.toast` + `.toast-header` + `.toast-body`；<https://getbootstrap.com/docs/5.3/components/toasts/>
- 备注：template 已导出 `message` 模块，需要确认是否可复用，否则新增 `tpl_message`；语义色与 `message-*` 一一对应。

### 12. model3d（3D 模型）
- 状态：已提交（[#13](https://github.com/funxdata/template/issues/13)）

- 样式源：`styles/components/model3d.scss`
- 关键 class：`vg-model3d`
- 建议模板：`tpl_model3d`
- 参考实现：
  - Bootstrap：`.ratio` 固定比例容器；<https://getbootstrap.com/docs/5.3/helpers/ratio/>
- 备注：容器型组件，模板只负责外层结构与加载态；需要固定宽高比与降级占位。

### 13. module（模块步骤）
- 状态：已提交（[#14](https://github.com/funxdata/template/issues/14)）

- 样式源：`styles/components/module.scss`
- 关键 class：`vg-module-steps`、`vg-btn`
- 建议模板：`tpl_module_steps`
- 参考实现：
  - Bootstrap：`.progress` + `.progress-bar`（步骤条可用进度表达）；<https://getbootstrap.com/docs/5.3/components/progress/>
  - Pico：`<progress>` 原生进度；<https://picocss.com/docs/progress>
- 备注：与 `frame-manager` 共用步骤条，建议一起设计；按钮区固定在模块底部。

### 14. open-folder（打开文件夹）
- 状态：已提交（[#15](https://github.com/funxdata/template/issues/15)）

- 样式源：`styles/components/open-folder.scss`
- 关键 class：`vg-open-folder`、`btn-group`、`path`、`vg-breadcrumbs-li`、`vg-open-folder-container`
- 建议模板：`tpl_open_folder`
- 参考实现：
  - Bootstrap：`.modal` + `.breadcrumb` 组合；<https://getbootstrap.com/docs/5.3/components/breadcrumb/>
  - Pure：`.pure-menu` 斜杠分隔的面包屑写法；<https://purecss.io/menus/>
- 备注：包含路径面包屑，可复用 `tpl_breadcrumbs`；返回按钮在无上级目录时 `disabled`。

### 15. progress（进度）
- 状态：已提交（[#16](https://github.com/funxdata/template/issues/16)）

- 样式源：`styles/components/progress.scss`
- 关键 class：`vg-progresss`、`vg-progresss-bar`、`progress-*`、`vg-progress-circle-module`
- 建议模板：`tpl_progress`（线形 + 圆形）
- 参考实现：
  - Pico：`<progress>` 原生元素；<https://picocss.com/docs/progress>
  - Bootstrap：`.progress` / `.progress-bar` / `.progress-bar-striped` / `.progress-bar-animated`；<https://getbootstrap.com/docs/5.3/components/progress/>
- 备注：圆形进度可作为参数切换；自定义进度条需要 `role="progressbar"` 与 `aria-valuenow`。

### 16. tooltip（提示）
- 状态：已提交（[#17](https://github.com/funxdata/template/issues/17)）

- 样式源：`styles/components/tooltip.scss`
- 关键 class：`vg-tooltip`、`tooltip-position-top/right/left`
- 建议模板：`tpl_tooltip`
- 参考实现：
  - Pico：`data-tooltip` + `aria-label`；<https://picocss.com/docs/tooltip>
  - Bootstrap：`.tooltip` / `.tooltip-inner` / `.bs-tooltip-*`，由 JS 生成；<https://getbootstrap.com/docs/5.3/components/tooltips/>
- 备注：位置用参数映射，内容通过插槽；触发元素需要可聚焦并设置 `aria-describedby`。

### 17. video（视频）
- 状态：已提交（[#18](https://github.com/funxdata/template/issues/18)）

- 样式源：`styles/components/video.scss`
- 关键 class：`vg-video`、`video-js`、`vjs-*`
- 建议模板：`tpl_video`
- 参考实现：
  - Bootstrap：`.ratio` / `.ratio-16x9` 包裹 `<video>`；<https://getbootstrap.com/docs/5.3/helpers/ratio/>
- 备注：兼容 video.js 的 class，模板负责容器与播放按钮结构；提供字幕 `<track>`。

---

## 元素（2）

### 18. icon（图标）
- 状态：已提交（[#19](https://github.com/funxdata/template/issues/19)）

- 样式源：`styles/element/icon.scss`
- 关键 class：`i[class*="ic-"]`（图标字体由外部包提供）
- 建议模板：`tpl_icon`
- 参考实现：
  - Bootstrap Icons：`<i class="bi bi-xxx">` 的命名与尺寸约定；<https://icons.getbootstrap.com/>
- 备注：只需输出 `<i class="vg-icon ic-xxx">`，图标名通过参数传入；装饰图标加 `aria-hidden="true"`。

### 19. images（图片预览）
- 状态：已提交（[#20](https://github.com/funxdata/template/issues/20)）

- 样式源：`styles/element/images.scss`
- 关键 class：`vg-image-preview`、`vg-pdf`、`reduce`、`increase`、`text-item`
- 建议模板：`tpl_image_preview`
- 参考实现：
  - Bootstrap：`.modal` + `.modal-dialog-centered` 的图片预览结构；<https://getbootstrap.com/docs/5.3/components/modal/>
  - Bootstrap figures：`<figure>` / `<figcaption>`；<https://getbootstrap.com/docs/5.3/content/figures/>
- 备注：包含缩放/切换按钮与信息侧栏，侧栏文本可通过参数传入；预览层需要 `role="dialog"` 与 `Esc` 关闭。

---

## 提交流程（补充）

1. 每个 issue 标题格式：`[组件] <组件名> 模板结构缺失`，正文附「样式源 / 关键 class / 参考实现链接 / 期望插槽」。
2. 结构说明优先参考上表的 Pico / Pure / Bootstrap 实现，保持 class 语义与 `aria-*` 一致。
3. 提交后在本仓库 `issues/` 记录一条 `NNN-template-<模块>.md`（模块、现象、template issue 链接）。
4. template 发布后：按 `src/styles.ts` 的加载方式在 `src/` 中对接模板，跑 `deno task view` 验证后删除临时记录。
