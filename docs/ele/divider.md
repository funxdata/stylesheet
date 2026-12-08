### divider

分隔线用于划分内容区块，样式库基于原生 `hr` 提供基础分隔线。

#### 示例

```html
<p>第一段内容</p>
<hr />
<p>第二段内容</p>
```

#### 垂直分隔

```html
<span>编辑</span>
<span class="divider-vertical"></span>
<span>复制</span>
```

垂直分隔没有内置类，可用 1px 宽的容器实现：

```html
<span style="display:inline-block;width:1px;height:1em;margin:0 .5rem;background:var(--border-color-200)"></span>
```

#### 说明

- `hr` 默认上下的外边距为 `1rem`，边框取 `--border-color-200`
- 分区标题之间优先用间距（`mb-16` 等）而不是连续分隔线
- 列表项之间的分隔优先用 `border-bottom`，不要在每个元素后插 `hr`
- 需要带文字的分隔（如"或"）时，用 flex + 两侧线条实现

#### 使用建议

| 场景 | 推荐做法 |
| --- | --- |
| 大段内容分区 | `hr` |
| 列表行分隔 | `border-bottom` |
| 按钮组之间的竖线 | 1px 容器或 `border-left` |
| 表单分组 | 标题 + 间距，避免滥用线条 |
