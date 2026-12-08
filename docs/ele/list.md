### list

列表用于展示有序或无序的条目集合，样式库通过 `list-style-*` 控制标记类型。

#### 示例

```html
<ul class="list-style-disc">
  <li>实心圆条目</li>
  <li>实心圆条目</li>
</ul>

<ol class="list-style-decimal">
  <li>第一步</li>
  <li>第二步</li>
</ol>
```

#### 标记类型

| 类名 | 标记 |
| --- | --- |
| `list-style-disc` | 实心圆 |
| `list-style-circle` | 空心圆 |
| `list-style-square` | 实心方块 |
| `list-style-decimal` | 1、2、3… |
| `list-style-decimal-leading-zero` | 01、02、03… |
| `list-style-lower-roman` | i、ii、iii… |
| `list-style-upper-roman` | I、II、III… |
| `list-style-auto` | 浏览器默认标记 |

#### 说明

- 列表容器默认带 `padding-inline-start: 1.2em` 与较大行高
- 无序列表用 `<ul>`，有序列表用 `<ol>`，不要用 `div` 模拟
- 嵌套列表保持缩进一致，层级不超过三层
- 纯布局用途的列表（如卡片网格）不要加 `list-style-*`，用 `grid` / `row` 组合

#### 无障碍

- 列表语义依赖 `<ul>` / `<ol>` / `<li>`，样式类只改变标记，不要替换标签
- 自定义图标列表用 `list-style: none` 时，仍需保留列表语义
