# 012 附属：待向 template 提交的 issue 清单

- 关联：`issues/012-developer-模块覆盖与-template-issue-流程.md`
- 目标仓库：<https://github.com/funxdata/template/issues>
- 状态：待提交（template 实现后回来补模块并验证）

每个条目写清：组件、样式源、关键 class、建议模板名、与现有模板的关系。
提交后把「状态」改为「已提交（链接）」，template 发布后在本仓库补模块并跑 `deno task dev` 验证。

---

## 组件（17）

### 1. accordion（手风琴）

- 样式源：`styles/components/accordion.scss`
- 关键 class：`vg-accordion`、`vg-accordion-li`、`vg-accordion-title`、`vg-accordion-content`、`.select`
- 建议模板：`tpl_accordion`（列表 + 展开项）
- 备注：展开态依赖 `.select`，模板需要输出该 class 与内容插槽

### 2. avatar（头像）

- 样式源：`styles/components/avatar.scss`
- 关键 class：`vg-avatar`、`vg-avatar-bg`、`avatar-size-*`
- 建议模板：`tpl_avatar`（图片/文字 + 尺寸参数）
- 备注：尺寸类较多，模板可用 `size` 参数映射

### 3. drawer（抽屉）

- 样式源：`styles/components/drawer.scss`
- 关键 class：`vg-drawers`
- 建议模板：`tpl_drawer`（遮罩 + 内容容器）
- 备注：与 `tpl_dialog_*` 结构接近，可复用遮罩与关闭按钮

### 4. dropdown（下拉）

- 样式源：`styles/components/dropdown.scss`
- 关键 class：`vg-dropdown`、`dropdowns-header`、`dropdowns-btn`、`dropdowns-value`、`deletetxt`、`.select`、`.disabled`
- 建议模板：`tpl_dropdown`（触发器 + 菜单项）
- 备注：template 已有 `select_option`，可参考其选项结构

### 5. footer（页脚）

- 样式源：`styles/components/footer.scss`
- 关键 class：`vg-footer`
- 建议模板：`tpl_footer`
- 备注：与 `tpl_page_header` 配套，属于页面骨架的一部分

### 6. frame-manager（框架管理）

- 样式源：`styles/components/frame-manager.scss`
- 关键 class：`vg-module-steps`
- 建议模板：`tpl_frame_manager`
- 备注：与 `module` 共用 `vg-module-steps`，建议合并设计（步骤条 + 框架容器）

### 7. header（页头）

- 样式源：`styles/components/header.scss`
- 关键 class：`vg-headers-doc`、`.logo`、`.name`、`.nav`、`vg-headers-preview-*`
- 建议模板：扩展已有的 `tpl_page_header`
- 备注：`tpl_page_header` 目前内容为空/待确认，需要标题、导航、右侧操作插槽

### 8. label（标签）

- 样式源：`styles/components/label.scss`
- 关键 class：`vg-label`、`vg-label-strong`、`on-strong`
- 建议模板：`tpl_label`
- 备注：`strong` 形态可作为参数

### 9. main（主内容区）

- 样式源：`styles/components/main.scss`
- 关键 class：`vg-main-doc`、`vg-mains`
- 建议模板：`tpl_main`
- 备注：页面骨架容器，和 header/footer 一起使用

### 10. menus（菜单）

- 样式源：`styles/components/menus.scss`
- 关键 class：`vg-menus`、`menus-bars`、`.select`、`icons`、`text`
- 建议模板：`tpl_menus`
- 备注：可复用 `tpl_app_aside` 的菜单项结构

### 11. message（消息提示）

- 样式源：`styles/components/message.scss`
- 关键 class：`vg-message`、`message-success`、`message-warn`、`message-error`、`message-info`、`message-size-lg`
- 建议模板：`tpl_message`
- 备注：template 已导出 `message` 模块，需要确认是否可复用，否则新增 `tpl_message`

### 12. model3d（3D 模型）

- 样式源：`styles/components/model3d.scss`
- 关键 class：`vg-model3d`
- 建议模板：`tpl_model3d`
- 备注：容器型组件，模板只负责外层结构与加载态

### 13. module（模块步骤）

- 样式源：`styles/components/module.scss`
- 关键 class：`vg-module-steps`、`vg-btn`
- 建议模板：`tpl_module_steps`
- 备注：与 `frame-manager` 共用步骤条，建议一起设计

### 14. open-folder（打开文件夹）

- 样式源：`styles/components/open-folder.scss`
- 关键 class：`vg-open-folder`、`btn-group`、`path`、`vg-breadcrumbs-li`、`vg-open-folder-container`
- 建议模板：`tpl_open_folder`
- 备注：包含路径面包屑，可复用 `tpl_breadcrumbs`

### 15. progress（进度）

- 样式源：`styles/components/progress.scss`
- 关键 class：`vg-progresss`、`vg-progresss-bar`、`progress-*`、`vg-progress-circle-module`
- 建议模板：`tpl_progress`（线形 + 圆形）
- 备注：圆形进度可作为参数切换

### 16. tooltip（提示）

- 样式源：`styles/components/tooltip.scss`
- 关键 class：`vg-tooltip`、`tooltip-position-top/right/left`
- 建议模板：`tpl_tooltip`
- 备注：位置用参数映射，内容通过插槽

### 17. video（视频）

- 样式源：`styles/components/video.scss`
- 关键 class：`vg-video`、`video-js`、`vjs-*`
- 建议模板：`tpl_video`
- 备注：兼容 video.js 的 class，模板负责容器与播放按钮结构

---

## 元素（2）

### 18. icon（图标）

- 样式源：`styles/element/icon.scss`
- 关键 class：`i[class*="ic-"]`（图标字体由外部包提供）
- 建议模板：`tpl_icon`
- 备注：只需输出 `<i class="vg-icon ic-xxx">`，图标名通过参数传入

### 19. images（图片预览）

- 样式源：`styles/element/images.scss`
- 关键 class：`vg-image-preview`、`vg-pdf`、`reduce`、`increase`、`text-item`
- 建议模板：`tpl_image_preview`
- 备注：包含缩放/切换按钮与信息侧栏，侧栏文本可通过参数传入
