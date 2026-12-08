### radio

单选框用于一组互斥选项中选一个。结构使用 `vg-radio`，选中态通过 `select` 类切换图标。

#### 示例

```html
<label class="vg-radio">
  <i class="vg-icon ic-radio-off"></i>
  <span class="text">未选中</span>
</label>
<label class="vg-radio select">
  <i class="vg-icon ic-radio-on"></i>
  <span class="text">已选中</span>
</label>
```

#### 尺寸

| 类名 | 说明 |
| --- | --- |
| `vg-radio` | 默认尺寸（图标 20px，文字 16px） |
| `vg-radio radio-size-sm` | 小尺寸（图标 16px，文字 14px） |

#### 状态

| 状态 | 标记 | 说明 |
| --- | --- | --- |
| 未选中 | 无 | 默认图标 `ic-radio-off` |
| 选中 | `select` | 切换为 `ic-radio-on`，图标使用品牌色 |
| 禁用 | 业务加 `disabled` | 不可点击，降低不透明度 |

#### 类名

- `vg-radio`：单选项容器
- `select`：选中状态
- `radio-size-sm`：小尺寸
- `.text`：选项文字

#### 使用建议

- 同组单选项用相同 `name`（原生 input）或业务状态保证互斥
- 选项超过 5 个时考虑改用 `select` 下拉
- 默认选中一个合理选项，避免让用户面对空选择
- 与 `Switch` 区分：单选框是"一组里选一个"，开关是"单个即时生效的二元状态"
