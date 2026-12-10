### nav

导航条用于页面内的一级模块切换，使用 `nav` 与 `nav-li`。

#### 示例

```html
<nav class="nav">
  <a class="nav-li select" href="/ele/color">颜色</a>
  <a class="nav-li" href="/ele/typography">排版</a>
  <a class="nav-li" href="/ele/grid">栅格</a>
</nav>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `nav` | 导航容器（flex 换行） |
| `nav-li` | 导航项 |
| `select` | 当前项（浅品牌背景 + 品牌色文字） |

#### 状态

| 状态 | 表现 |
| --- | --- |
| 默认 | 灰色文字，透明背景 |
| `:hover` | 背景变浅灰，文字加深 |
| `select` | 浅品牌背景，品牌色文字，默认光标 |

#### 对齐

导航容器支持外部对齐工具类组合（如 `justify-center`），内部项保持固定内边距。

#### 使用建议

- 一级导航项控制在 3–7 个，过多时改用侧边菜单
- 当前项只保留一个，子路由由业务映射到对应一级项
- 导航项文案统一长度，避免宽度跳跃
- 移动端优先改为下拉或横向滚动

#### 无障碍

- 使用 `<nav>` 包裹，并通过 `aria-label` 区分多个导航区域
- 当前项加 `aria-current="page"`
- 保留键盘焦点样式，不要移除 `:focus-visible` 轮廓
