### drawer

抽屉从屏幕边缘滑出，承载设置、详情、筛选等不需要离开当前页面的内容。新样式基于原生
`<dialog>` 实现（`dialog.vg-drawers`），同时兼容旧的 `.vg-drawers-container > .vg-drawers`
遮罩容器结构。

#### 示例：原生 dialog 抽屉

```html
<dialog class="vg-drawers vg-drawers--end"
        id="drawer-example"
        aria-labelledby="drawer-example-title"
        data-drawer-backdrop="true"
        data-drawer-keyboard="true"
        data-drawer-scroll="false">
  <div class="vg-drawers-header">
    <h5 class="vg-drawers-title" id="drawer-example-title">筛选条件</h5>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-drawer-close aria-label="关闭">
      <i class="vg-icon icon-close" aria-hidden="true"></i>
    </button>
  </div>
  <div class="vg-drawers-body">
    <!-- 表单 / 筛选内容 -->
  </div>
  <div class="vg-drawers-footer">
    <button class="vg-btn">重置</button>
    <button class="vg-btn btn-type-brand">应用</button>
  </div>
</dialog>
```

> 原生 `<dialog>` 默认隐藏；打开需调用 `showModal()`（模态，带 `::backdrop` 与焦点锁定）或
> `show()`（非模态，配合 `data-drawer-scroll="true"` / `data-drawer-backdrop="false"`），
> 关闭调用 `close()`。`::backdrop` 在支持原生 dialog 的浏览器中自动渲染。

#### 示例：旧容器结构（兼容）

```html
<div class="vg-drawers-container">
  <div class="vg-drawers">
    <div class="vg-drawers-header">筛选条件</div>
    <div class="vg-drawers-body">
      <!-- 表单 / 筛选内容 -->
    </div>
    <div class="vg-drawers-footer">
      <button class="vg-btn">重置</button>
      <button class="vg-btn btn-type-brand">应用</button>
    </div>
  </div>
</div>
```

#### 位置

| 类名 | 说明 |
| --- | --- |
| `vg-drawers--start` / `vg-drawers--left` | 左侧（`--left` 为旧别名） |
| `vg-drawers--end` | 右侧（默认） |
| `vg-drawers--top` | 顶部，占满宽度 |
| `vg-drawers--bottom` | 底部，占满宽度 |
| `vg-drawers--fullscreen` | 全屏 |

#### 尺寸与变体

| 类名 | 说明 |
| --- | --- |
| `vg-drawers--sm` / `--md` / `--lg` | 窄 / 中 / 宽档位（左右抽屉为宽度，顶底抽屉为高度） |
| `vg-drawers--sheet` | 底部 sheet：移动端贴底全宽，桌面端居中限宽 760px（配合 `--bottom`） |
| `vg-drawers--translucent` | 半透明毛玻璃面板 |
| `vg-drawers--instant` | 跳过打开动画（配合 `prefers-reduced-motion`） |
| `vg-drawers--dark` | 深色面板外观 |

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-drawers` | 原生 `<dialog>` 抽屉主体 / 旧结构面板 |
| `vg-drawers-container` | 旧结构遮罩层（固定覆盖全屏） |
| `vg-drawers-header` | 标题栏（含关闭按钮） |
| `vg-drawers-title` | 标题节点（`h5`/`span`，自动省略与换行） |
| `vg-drawers-body` | 内容区，超出时内部滚动 |
| `vg-drawers-footer` | 底部操作区（默认右对齐） |
| `vg-drawers-module` / `--module-title` | 抽屉内表单分区卡片 |
| `vg-drawers-module-footer` | 紧凑型底部操作区 |

#### CSS 变量

在 `.vg-drawers` 上可覆盖以下变量：

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--vg-drawer-width` | `55%`（dialog 默认 `60vw`） | 左右抽屉宽度 |
| `--vg-drawer-height` | `30vh` | 顶部 / 底部抽屉高度 |
| `--vg-drawer-max-width` | `960px`（dialog 默认 `60vw`） | 最大宽度 |
| `--vg-drawer-min-width` | `900px`（dialog 默认 `0`） | 最小宽度 |
| `--vg-drawer-bg` | `var(--bg-gray-100)` | 面板背景 |
| `--vg-drawer-color` | `var(--color-gray-900)` | 标题 / 主文字颜色 |
| `--vg-drawer-body-color` | `var(--color-gray-800)` | 内容文字颜色 |
| `--vg-drawer-border-color` | `var(--border-color-100)` | 头部分隔线 / 模块边框 |
| `--vg-drawer-radius` | `0px` | 面板圆角（sheet 会覆盖顶部圆角） |
| `--vg-drawer-backdrop-bg` | `rgba(0,0,0,.4)` | 遮罩背景（`::backdrop`） |
| `--vg-drawer-backdrop-blur` | `0px` | 遮罩模糊（半透明面板可调） |
| `--vg-drawer-transition-duration` | `0.3s` | 打开 / 关闭动画时长（`--instant` 为 `0s`） |
| `--vg-drawer-transition-timing` | `cubic-bezier(0.4,0,0.2,1)` | 动画缓动 |

#### 与 dialog 的选择

| 场景 | 推荐 |
| --- | --- |
| 简短确认 | `dialog` |
| 长表单、筛选、详情 | `drawer` |
| 需要边看列表边编辑 | `drawer` |
| 强中断、必须立即处理 | `dialog` |

#### 使用建议

- 抽屉宽度与内容匹配：筛选用窄抽屉（`--sm`），详情用宽抽屉（`--lg`）
- 头部和底部固定，只让 `vg-drawers-body` 滚动
- 移动端优先使用全屏抽屉（`media-pad` 下左右抽屉会自动全宽）
- 关闭前若有未保存修改，需要二次确认
- 动画默认遵循 `prefers-reduced-motion`；需要完全静态可加 `--instant`

#### 无障碍

- 使用原生 `<dialog>` 时，`showModal()` 自带焦点锁定与顶层渲染；容器使用 `role="dialog"` 与 `aria-modal="true"`
- 标题通过 `aria-labelledby` 关联，无标题时使用 `aria-label`
- 提供明确的关闭按钮与 `Esc` 关闭方式（可用 `data-drawer-keyboard="false"` 禁用）
- 打开时锁定背景滚动（非模态可通过 `data-drawer-scroll="true"` 保持滚动）
- 行为层可读取 `data-drawer-backdrop`（`true` / `static` / `false`）、`data-drawer-keyboard`、`data-drawer-scroll`
