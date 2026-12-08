### tooltip

文字提示用于补充说明，悬浮或聚焦时在元素旁显示一小段文字，使用 `vg-tooltip`。

#### 示例

```html
<span class="vg-tooltip tooltip-position-top" data-tip="最多 20 个字符">
  名称
</span>
```

#### 方向

| 类名 | 说明 |
| --- | --- |
| 无方向类 | 默认在元素上方显示 |
| `tooltip-position-top` | 上方 |
| `tooltip-position-left` | 左侧 |

方向类通过 `::before` / `::after` 绘制气泡与箭头，按可用空间选择方向。

#### 说明

- 提示内容由 `data-tip` 提供，`:hover` 时显示
- 提示只承载补充信息，不能放操作按钮或长段落
- 不要用 tooltip 承载必须阅读的内容，它在触屏和键盘场景下不可靠
- 同类信息优先直接写在界面上，tooltip 只作补充

#### 使用建议

| 场景 | 推荐 |
| --- | --- |
| 图标按钮名称 | `aria-label` + tooltip |
| 字段说明 | 字段下方提示文字 |
| 截断文本的完整内容 | tooltip 或点击展开 |
| 表单错误 | 输入框下方错误文案，不用 tooltip |

#### 无障碍

- 触发元素需要可聚焦（`tabindex="0"` 或本身是按钮）
- 提示文本同时作为 `aria-describedby` 的内容
- 触屏设备无法悬浮，关键说明必须常驻可见

#### 样式补充（2026-12）

- 支持 `tooltip-position-top` / `tooltip-position-left` / `tooltip-position-right` 三种方向
- 提示最大宽度 `16rem`，支持多行居中显示
- 触发元素需要可聚焦，并保留 `:focus-visible` 反馈
