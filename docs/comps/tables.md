### tables

表格用于结构化数据展示，使用 `vg-tables`，支持表头、行悬停、对齐与行内下拉操作。

#### 示例

```html
<div class="vg-tables">
  <div class="vg-tables-header">
    <div class="tables-col">名称</div>
    <div class="tables-col">状态</div>
    <div class="tables-col tables-col-last">操作</div>
  </div>
  <div class="vg-tables-body">
    <div class="tables-body-scroller">
      <div class="tables-row">
        <div class="tables-col">品牌升级</div>
        <div class="tables-col">进行中</div>
        <div class="tables-col tables-col-last">编辑</div>
      </div>
    </div>
  </div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-tables` | 表格容器 |
| `vg-tables-header` | 表头区 |
| `vg-tables-body` | 表体区 |
| `tables-body-scroller` | 横向滚动容器 |
| `tables-row` | 行 |
| `tables-row-child` | 子行（展开、嵌套） |
| `tables-col` | 单元格 |
| `tables-col-last` | 最后一列（操作列） |

#### 对齐

| 类名 | 说明 |
| --- | --- |
| `tables-align-left` | 左对齐 |
| `tables-align-center` | 居中对齐 |

#### 行内操作

最后一列常放下拉菜单，结构复用 `vg-dropdowns-title` 与 `vg-dropdowns-content`，展开时注意不要被 `overflow` 裁切。

#### 使用建议

- 表头固定，表体滚动；宽表允许横向滚动而不是压缩列
- 数字右对齐、文本左对齐，操作列固定宽度
- 行悬停高亮用于指示当前行，但不要只靠 hover 表达选中
- 空数据、加载中、加载失败都要有对应行内状态
- 排序、筛选等能力放在表头，图标表达方向

#### 无障碍

- 语义表格优先使用原生 `<table>`；div 结构需要 `role="table"` / `row` / `cell`
- 表头用 `scope="col"` 关联列
- 操作按钮需要可读名称，不要只放图标
