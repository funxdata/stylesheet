### badges

徽章用于表达状态、分类或数量，颜色通过 `badge-*` 控制。

#### 示例

```html
<span class="badge badge-primary">Primary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-danger">Danger</span>
<span class="badge badge-info">Info</span>
<span class="badge badge-light">Light</span>
<span class="badge badge-dark">Dark</span>
<span class="badge badge-primary badge-pill">99+</span>
```

#### 类名

- `badge`：基础徽章
- `badge-pill`：圆角胶囊
- `badge-primary` / `success` / `warning` / `danger` / `info` / `light` / `dark`：语义色

#### 语义对照

| 类名 | 语义 | 常见场景 |
| --- | --- | --- |
| `badge-primary` | 主要 | 当前分类、重点标记 |
| `badge-success` | 成功 | 已完成、已通过 |
| `badge-warning` | 警告 | 待处理、即将到期 |
| `badge-danger` | 危险 | 失败、已过期 |
| `badge-info` | 信息 | 中性提示 |
| `badge-light` / `badge-dark` | 中性 | 默认标签 |

#### 数量徽标

```html
<span class="badge badge-danger badge-pill">12</span>
<span class="badge badge-danger badge-pill">99+</span>
```

- 超过两位数时截断为 `99+`，避免撑破布局
- 数量徽标通常叠加在图标右上角，用 `position: relative` 定位

#### 注意

- 徽章只表达状态，不要在里面放操作按钮
- 颜色不是唯一信息通道：状态徽章最好同时带文字（如"已完成"），不要只靠颜色区分
- 同一列表里的徽章保持相同尺寸与对齐方式
