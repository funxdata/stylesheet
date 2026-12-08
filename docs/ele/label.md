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

#### 必填标记

```html
<label class="vg-label vg-label-required">项目名称</label>
```

`vg-label-required` 会在标签末尾追加品牌错误色星号，不需要手写 `*`。

#### 变体

| 类名 | 说明 |
| --- | --- |
| `vg-label` | 基础标签（行内 flex、14px、500 字重） |
| `on-strong` | 配合内部 `.vg-label-strong` 显示强调标记 |
| `vg-label-strong` | 标签前的强调文字（如"必填""新"），默认隐藏 |
| `vg-label-required` | 必填星号 |
| `disabled` | 禁用态（降低不透明度、禁用光标） |

#### 说明

- `on-strong` 需要同时存在 `.vg-label-strong`，否则不会展开强调区
- 标签与输入框保持 `0.375rem` 的下边距，表单内统一左对齐
- 标签文字保持简短，说明性内容放到输入框下方的提示位

#### 无障碍

- 使用 `<label for="字段 id">` 关联输入框，点击标签即可聚焦
- 必填项用 `required` 或 `aria-required="true"` 表达，不要只靠星号
- 强调标记（如"新"）属于装饰时加 `aria-hidden="true"`
