### grid

栅格使用 `row` 与 `pcol-*` 控制列宽，使用 `prow-*` 控制行高。
数值以设计稿的 16 列/百分比体系为准。

#### 示例

```html
<div class="row pcol-16">
  <div class="pcol-4">4 列</div>
  <div class="pcol-4">4 列</div>
  <div class="pcol-8">8 列</div>
</div>
```

#### 类名

- `row` / `rowcolumn`：主轴方向
- `pcol-*` / `prow-*`：宽高比例
- `grid` / `grid-col-2`：等分网格
