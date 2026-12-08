### label

标签用于标注表单字段或强调一段短文本，使用 `vg-label`。

#### 示例

```html
<label class="vg-label">名称</label>
<label class="vg-label on-strong">
  <span class="vg-label-strong">必填</span>
  项目名称
</label>
```

#### 变体

| 类名 | 说明 |
| --- | --- |
| `vg-label` | 基础标签 |
| `on-strong` | 配合内部 `.vg-label-strong` 显示强调标记 |
| `vg-label-strong` | 标签前的强调文字（如"必填""新"） |

#### 说明

- `on-strong` 需要同时存在 `.vg-label-strong`，否则不会展开强调区
- 标签与输入框保持固定间距，表单内统一使用左对齐
- 标签文字保持简短，说明性内容放到输入框下方的提示位

#### 无障碍

- 使用 `<label for="字段 id">` 关联输入框，点击标签即可聚焦
- 必填项用 `required` 或 `aria-required="true"` 表达，不要只靠颜色
- 强调标记（如"新"）属于装饰时加 `aria-hidden="true"`
