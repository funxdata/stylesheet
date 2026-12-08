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

#### 16 列体系

| 类名 | 占比 | 常见用法 |
| --- | --- | --- |
| `pcol-4` | 25% | 四等分卡片、指标块 |
| `pcol-6` | 37.5% | 左右分栏的窄侧 |
| `pcol-8` | 50% | 左右等分 |
| `pcol-12` | 75% | 主内容区 |
| `pcol-16` | 100% | 整行容器 |

`prow-*` 遵循同一套比例，用于需要按高度对齐的区域。

#### 等分网格

```html
<div class="grid grid-col-2">
  <div>第一列</div>
  <div>第二列</div>
</div>
```

- `grid`：等分网格容器
- `grid-col-2` / `grid-col-3`：固定列数，列宽自动均分

#### 组合示例

```html
<div class="row pcol-16">
  <aside class="pcol-3">侧栏</aside>
  <main class="pcol-13">主内容</main>
</div>
```

#### 类名

- `row` / `rowcolumn`：主轴方向
- `pcol-*` / `prow-*`：宽高比例
- `grid` / `grid-col-2`：等分网格

#### 注意

- 列宽之和不要超过 16，超出的部分会换行
- 侧栏与主内容都使用同一套栅格单位，避免在业务里写死像素宽度
- 内容需要占满剩余空间时用 `flex1`，不要靠计算百分比
