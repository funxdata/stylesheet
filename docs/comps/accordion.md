### accordion

折叠面板用于分组展示可收起的内容，使用 `vg-accordion`。

#### 示例

```html
<ul class="vg-accordion">
  <li class="vg-accordion-li select">
    <div class="vg-accordion-title">
      <span class="name">基础设置</span>
      <i class="vg-icon icon-down" aria-hidden="true"></i>
    </div>
    <div class="vg-accordion-content">
      收起时的默认展开项内容。
    </div>
  </li>
  <li class="vg-accordion-li">
    <div class="vg-accordion-title">
      <span class="name">高级设置</span>
      <i class="vg-icon icon-down" aria-hidden="true"></i>
    </div>
    <div class="vg-accordion-content">
      点击标题展开。
    </div>
  </li>
</ul>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-accordion` | 面板容器 |
| `vg-accordion-li` | 单个面板项 |
| `vg-accordion-title` | 标题栏（可点击） |
| `.name` | 标题文字 |
| `vg-accordion-content` | 内容区 |
| `select` | 展开状态 |

#### 状态

| 状态 | 表现 |
| --- | --- |
| 默认 | 内容收起，标题显示 |
| `:hover` | 标题背景变浅 |
| `select` | 内容展开，标题高亮 |

#### 使用建议

- 同一时间建议只展开一个面板（手风琴模式），避免页面过长
- 标题保持简短，摘要可放在标题右侧
- 内容区高度变化使用过渡动画，尊重 `prefers-reduced-motion`
- 面板数量超过 8 个时，考虑改为选项卡或分组页面

#### 无障碍

- 标题使用 `<button>` 并设置 `aria-expanded`
- 内容区用 `aria-controls` 关联，收起时可用 `hidden`
- 键盘 `Enter` / `Space` 可切换展开状态

#### 样式补充（2026-12）

- 容器圆角 `0.75rem`，最后一项标题去掉底边框
- `vg-accordion-li.disabled`：禁用态（降低不透明度、不可点击）
- 标题 hover 增加浅灰背景
- 内容区展开时带 `0.75rem 1rem 1rem` 内边距
