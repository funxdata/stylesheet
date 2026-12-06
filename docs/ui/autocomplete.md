### autocomplete

自动完成输入框由输入框和候选列表组成。候选列表通常由业务按接口结果渲染，
样式复用输入框和下拉面板。

#### 示例

```html
<div class="vg-input input-size-md">
  <input placeholder="输入关键字" value="设计" />
</div>
<ul class="vg-dropdowns-content">
  <li>设计规范</li>
  <li>设计素材</li>
  <li>设计软件</li>
</ul>
```

#### 说明

- 输入框使用 `vg-input` 与 `input-size-*`
- 候选列表使用 `vg-dropdowns-content`
- 选中项通过业务状态添加 `select` 类
