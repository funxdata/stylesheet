### checkboxes

复选框支持未选中、选中和禁用状态。

#### 示例

```html
<label class="vg-checkboxs">
  <i class="vg-icon ic-checkbox-off"></i>
  <span class="label">未选中</span>
</label>
<label class="vg-checkboxs select">
  <i class="vg-icon ic-checkbox-on"></i>
  <span class="label">已选中</span>
</label>
<label class="vg-checkboxs disabled">
  <i class="vg-icon ic-checkbox-off"></i>
  <span class="label">禁用</span>
</label>
```

#### 带原生输入框

需要键盘操作与表单提交时，用隐藏的原生 `input` 承载状态：

```html
<label class="vg-checkboxs">
  <input type="checkbox" class="sr-only" checked />
  <i class="vg-icon ic-checkbox-on"></i>
  <span class="label">同意协议</span>
</label>
```

#### 状态

| 状态 | 标记 | 说明 |
| --- | --- | --- |
| 未选中 | 无 | 默认态 |
| 选中 | `select` | 图标切换为 `ic-checkbox-on` |
| 禁用 | `disabled` | 不可点击，降低不透明度 |
| 半选 | 业务自行处理 | 用于"部分子项选中"的父级 |

#### 类名

- `vg-checkboxs`：复选框项
- `select`：选中状态
- `disabled`：禁用状态

#### 无障碍

- 用 `<label>` 包裹，保证点击文字也能切换
- 状态变化通过原生 `checked` + `aria-checked` 同步
- 半选状态设置 `aria-checked="mixed"`
- 不要把复选框伪装成开关，二元即时生效的场景用 `Switch`
