### dropdown

下拉菜单用于承载次级操作或选项列表，使用 `vg-dropdown`。

#### 示例

```html
<div class="vg-dropdown">
  <button class="vg-dropdown-title" type="button" aria-haspopup="menu" aria-expanded="false">
    <span class="names">更多操作</span>
    <i class="vg-icon icon-down" aria-hidden="true"></i>
  </button>
  <div class="vg-dropdown-content" role="menu">
    <button class="vg-dropdown-li select" type="button" role="menuitem">编辑</button>
    <button class="vg-dropdown-li" type="button" role="menuitem" disabled>复制（禁用）</button>
    <div class="vg-dropdown-divider" role="separator"></div>
    <button class="vg-dropdown-li deletetxt" type="button" role="menuitem">删除</button>
  </div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-dropdown` | 下拉容器 |
| `vg-dropdown-title` | 触发区（`<button>`，含 `.names` 文案与图标） |
| `vg-dropdown-content` | 菜单面板，收起时追加 `hide` |
| `vg-dropdown-li` | 菜单项 |
| `vg-dropdown-divider` | 菜单分隔线 |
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

#### 样式补充（2026-12）

- 变体：`dropdowns-block`、`dropdowns-inline`、`dropdowns-position`、`dropdowns-position-top`、`dropdowns-top-right`
- 尺寸：`dropdowns-size-sm`、`dropdowns-width-sm` / `md` / `lg`
- 行内下拉：`vg-dropdowns`、`vg-dropdowns-title`、`vg-dropdowns-content`、`vg-dropdowns-li`（表格操作列复用）
- `.disabled` 同时作用于触发区与菜单项
- 面板宽度默认与触发区对齐，可用 `dropdowns-width-*` 覆盖
