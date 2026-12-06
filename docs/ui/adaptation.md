### adaptation

通过 `row` / `rowcolumn`、`prow-*` / `pcol-*` 和 `flex1` 适配不同宽度。
表格、侧栏和主内容都使用同一套栅格单位，避免在业务里写死像素宽度。

#### 示例

```html
<div class="row pcol-16">
  <div class="pcol-8">左侧内容</div>
  <div class="pcol-8">右侧内容</div>
</div>
```

#### 常用类

- `row` / `rowcolumn`：横向/纵向排列
- `pcol-*` / `prow-*`：宽度/高度比例
- `flex1`：占据剩余空间
