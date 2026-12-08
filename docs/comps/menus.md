### menus

菜单用于侧边导航与文档目录，普通菜单使用 `vg-menus`，文档目录使用 `vg-menus-doc`。

#### 示例

```html
<ul class="vg-menus">
  <li class="vg-menus-li">
    <div class="menus-bars">
      <i class="vg-icon icon-home" aria-hidden="true"></i>
      <span>首页</span>
    </div>
  </li>
  <li class="vg-menus-li select">
    <div class="menus-bars">
      <i class="vg-icon icon-chart" aria-hidden="true"></i>
      <span>数据</span>
    </div>
  </li>
</ul>
```

#### 文档目录样式

```html
<ul class="vg-menus-doc">
  <li class="vg-menus-doc-li select">
    <i class="icons icon-file" aria-hidden="true"></i>
    <span class="text">文档框架</span>
  </li>
  <li class="vg-menus-doc-li">
    <i class="icons icon-file" aria-hidden="true"></i>
    <span class="text">页头</span>
  </li>
</ul>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-menus` | 普通侧边菜单 |
| `vg-menus-li` | 菜单项 |
| `menus-bars` | 菜单行（图标 + 文字） |
| `select` | 选中态 |
| `vg-menus-doc` | 文档目录菜单 |
| `vg-menus-doc-li` | 文档目录项 |
| `icons` / `text` | 图标与文字 |

#### 说明

- 选中项通过品牌色背景/文字 + 左侧指示条表达
- 菜单项高度统一，图标区固定宽度
- 层级不超过两级，子菜单用缩进与更小字号
- 长菜单支持折叠，折叠状态需要保留图标提示

#### 无障碍

- 使用 `<nav>` 包裹菜单，菜单项用 `<a>` 或 `<button>` 表达跳转/动作
- 当前项加 `aria-current="page"`
- 键盘可聚焦每一项，展开/收起状态用 `aria-expanded`

#### 样式补充（2026-12）

- `vg-menus--horizontal`：水平菜单（图标与文字同行）
- `vg-menus-group-title`：分组标题（小号、大写、灰色）
- `vg-menus-li.disabled`：禁用项（降低不透明度、不可点击）
