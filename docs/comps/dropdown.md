### dropdown

下拉菜单用于承载次级操作或选项列表，使用 `vg-dropdown`。

#### 示例

```html
<div class="vg-dropdown">
  <div class="vg-dropdown-title">
    <span class="names">更多操作</span>
    <i class="vg-icon icon-down" aria-hidden="true"></i>
  </div>
  <div class="vg-dropdown-content">
    <div class="vg-dropdown-li">编辑</div>
    <div class="vg-dropdown-li">复制</div>
    <div class="vg-dropdown-li deletetxt">删除</div>
  </div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-dropdown` | 下拉容器 |
| `vg-dropdown-title` | 触发区（含 `.names` 文案与图标） |
| `vg-dropdown-content` | 菜单面板 |
| `vg-dropdown-li` | 菜单项 |
| `deletetxt` | 危险操作项（红色 + 分隔线） |
| `select` | 选中项 |
| `disabled` | 禁用 |

#### 带表头的下拉

| 类名 | 说明 |
| --- | --- |
| `dropdowns-header` | 面板头部（搜索、标题） |
| `dropdowns-btn` | 头部按钮 |
| `dropdowns-value` | 当前值展示 |
| `vg-dropdowns-title` / `vg-dropdowns-content` | 表格内行内下拉复用 |

#### 使用建议

- 菜单项按使用频率排序，危险操作放最后并用 `deletetxt`
- 同一菜单只保留一个主操作，避免多个同级强调
- 面板宽度与触发区对齐，内容过多时内部滚动
- 点击外部关闭；`Esc` 关闭；键盘上下键移动焦点

#### 无障碍

- 触发区用 `<button>` 并设置 `aria-haspopup="menu"`、`aria-expanded`
- 面板 `role="menu"`，菜单项 `role="menuitem"`
- 打开后焦点移入第一个菜单项，关闭后回到触发区
