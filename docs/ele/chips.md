### chips

Chips 用于展示轻量的标签、筛选项或已选条件，视觉上复用徽章的胶囊样式。

#### 示例

```html
<span class="badge badge-pill badge-light">全部</span>
<span class="badge badge-pill badge-primary">设计</span>
<span class="badge badge-pill badge-success">已完成</span>
<span class="badge badge-pill badge-warning">进行中</span>
```

#### 可选中

```html
<button class="badge badge-pill badge-light" type="button">未选</button>
<button class="badge badge-pill badge-primary select" type="button" aria-pressed="true">
  已选
</button>
```

- 选中态复用 `select` 类，按钮语义用 `aria-pressed` 表达
- 筛选项互斥时用单选组，多选时用 `aria-pressed` 按钮组

#### 可删除

```html
<span class="badge badge-pill badge-light">
  设计规范
  <i class="vg-icon icon-close" aria-hidden="true"></i>
</span>
```

删除图标需要有可访问的名称（如 `aria-label="移除 设计规范"`）。

#### 语义色

| 类名 | 语义 |
| --- | --- |
| `badge-primary` | 主要、当前筛选项 |
| `badge-success` | 已完成、正常 |
| `badge-warning` | 待处理、提醒 |
| `badge-danger` | 失败、异常 |
| `badge-light` | 默认、未选中 |

#### 说明

Chips 本身通常需要业务交互，静态展示使用 `badge badge-pill`；
可点击时在外层增加按钮语义或 `cursor` 样式。

#### 注意

- 同一组 chips 保持相同尺寸与内边距，避免参差不齐
- 数量超过一行时允许换行，不要横向截断
- 可删除 chip 的关闭图标点击区域要足够大（至少 24×24）
