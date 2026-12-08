### select

下拉选择使用 `vg-select`，选择项使用原生 `option` 或业务下拉面板。

#### 示例

```html
<select class="vg-select input-size-md">
  <option>全部</option>
  <option selected>设计</option>
  <option>开发</option>
</select>
```

#### 尺寸

| 类名 | 高度 | 使用场景 |
| --- | --- | --- |
| `input-size-sm` | 小 | 表格内筛选、工具条 |
| `input-size-md` | 默认 | 表单主区域 |
| `input-size-lg` | 大 | 登录、引导等大间距页面 |

#### 状态

```html
<!-- 禁用 -->
<select class="vg-select input-size-md" disabled>
  <option>不可选择</option>
</select>

<!-- 多选 -->
<select class="vg-select input-size-md" multiple>
  <option selected>设计</option>
  <option selected>开发</option>
</select>
```

- 禁用时增加 `disabled`，同时保留可读的占位文案
- 多选会展开为列表框，窄屏下优先改用 Checkbox 组合

#### 类名

- `vg-select`：选择器外观
- `input-size-*`：尺寸
- 禁用时增加 `disabled`

#### 使用建议

- 选项超过 10 项时，使用带搜索的下拉面板替代原生 `select`
- 选项文案保持简短，单位与说明放到 `option` 之外
- 未选择时给出明确的占位项（如"请选择"），不要留空
