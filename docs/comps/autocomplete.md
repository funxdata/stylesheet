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

#### 状态

```html
<!-- 无匹配 -->
<ul class="vg-dropdowns-content" data-empty="true">
  <li class="text-center color-gray-400">没有匹配结果</li>
</ul>

<!-- 加载中 -->
<ul class="vg-dropdowns-content">
  <li class="text-center color-gray-400">加载中…</li>
</ul>
```

#### 键盘交互

| 按键 | 行为 |
| --- | --- |
| `↑` / `↓` | 在候选列表内移动高亮项 |
| `Enter` | 选中当前高亮项 |
| `Esc` | 关闭候选列表 |
| `Tab` | 离开输入框并关闭列表 |

高亮项通过 `select` 类标记，同时同步 `aria-activedescendant`。

#### 说明

- 输入框使用 `vg-input` 与 `input-size-*`
- 候选列表使用 `vg-dropdowns-content`
- 选中项通过业务状态添加 `select` 类
- 输入停止后再发起请求（建议 200–300ms 防抖），避免每次按键都请求
- 结果为空、加载中、请求失败都要有明确文案，不能只显示空列表

#### 无障碍

- 输入框设置 `role="combobox"`、`aria-expanded`、`aria-controls`
- 候选列表设置 `role="listbox"`，每项 `role="option"`
- 不要只靠颜色表达高亮项，保留背景与外框变化
