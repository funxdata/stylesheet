### progress

进度条用于展示任务完成度，支持自定义条、原生 `progress` 与环形进度。

#### 示例

```html
<!-- 自定义进度条 -->
<div class="vg-progresss">
  <div class="vg-progresss-bar">
    <div class="bar" style="width: 60%"></div>
  </div>
  <span class="vg-progresss-text">60%</span>
</div>

<!-- 原生 progress -->
<progress class="vg-progress" value="60" max="100"></progress>
```

#### 尺寸

| 类名 | 说明 |
| --- | --- |
| `vg-progresss` | 默认进度条 |
| `progresss-size-sm` | 小尺寸（配合 `.vg-progresss-bar`） |

#### 语义变体

| 类名 | 说明 |
| --- | --- |
| `progress-error` | 失败 / 危险 |
| `progress-warn` | 警告 |
| `progress-info` | 信息 |

变体作用在 `vg-progress` 的 `::-webkit-progress-value` 上，颜色跟随主题。

#### 环形进度

```html
<div class="vg-progress-circle-module">
  <div class="vg-progress-circle-module-content">
    <svg class="vg-progress-circle-module-svg">
      <circle class="circle-bg"></circle>
      <circle class="circle"></circle>
    </svg>
  </div>
</div>
```

#### 说明

- 进度值通过内联 `width` 或 `value` 控制，样式只负责外观
- 不确定时长的任务用 `indeterminate`，不要伪造百分比
- 进度文案与视觉比例保持一致，四舍五入后不要出现"100%"但仍未完成
- 环形进度用于仪表盘类场景，常规列表优先线性进度条

#### 无障碍

- 使用原生 `<progress>` 时自带语义；自定义进度条需要 `role="progressbar"` 与 `aria-valuenow` / `aria-valuemin` / `aria-valuemax`
- 进度变化频繁时使用 `aria-live="off"`，避免屏幕阅读器反复播报

#### 样式补充（2026-12）

- 自定义进度：`.vg-progresss` > `.vg-progresss-bar` > `.bar`，文本 `.vg-progresss-text`
- 原生进度：`<progress class="vg-progress">`，语义变体 `progress-error` / `progress-warn` / `progress-info`
- 小尺寸：`.progresss-size-sm .vg-progresss-bar`
- 环形：`.vg-progress-circle-module` + `-content` + `-svg`（`.circle` / `.circle-bg` / `-value`）
- 不确定进度：使用 `indeterminate`
