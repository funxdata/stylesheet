### range

范围滑块用于连续数值选择。原生 `input[type=range]` 可以直接使用，
外层可加 `vg-input` 保持间距一致。

#### 示例

```html
<div class="vg-input input-size-md">
  <input type="range" min="0" max="100" value="60" />
</div>
```

#### 带当前值

```html
<div class="row align-center pcol-16">
  <input type="range" min="0" max="100" value="60" />
  <span class="text-sm color-gray-600">60%</span>
</div>
```

#### 常用属性

| 属性 | 说明 |
| --- | --- |
| `min` / `max` | 取值范围 |
| `step` | 步长，默认 1 |
| `value` | 当前值 |
| `disabled` | 禁用 |

#### 说明

- 轨道与滑块样式跟随浏览器和基础输入样式
- 需要显示当前值时，在右侧补充文本
- 数值需要精确输入时，同时提供数字输入框，滑块只承担快速调整
- 离散档位（如 1–5 星）建议用 `step` 或改用分段按钮，避免用户停在中间值
