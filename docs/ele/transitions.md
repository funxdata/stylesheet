### transitions

过渡用于交互反馈，样式库只提供基础过渡类，具体动画由业务按需启用。

#### 示例

```html
<div class="transition">鼠标移入查看过渡</div>
<div class="transition-all">全属性过渡</div>
<div class="transition-transform">位移/缩放过渡</div>
```

#### 过渡类型

| 类名 | 过渡属性 | 适用场景 |
| --- | --- | --- |
| `transition` | 颜色、背景、边框 | 按钮、链接、菜单项 |
| `transition-all` | 全部属性 | 结构简单的小组件 |
| `transition-transform` | `transform` | 位移、缩放、展开收起 |
| `transition-opacity` | 透明度 | 淡入淡出、遮罩 |

#### 时长与缓动

- 交互反馈：`150ms` 左右，过长会让点击显得迟钝
- 展开/收起：`200ms ~ 300ms`，配合 `ease-out`
- 页面级切换不建议加过渡，避免阻塞内容阅读
- 缓动优先使用 `ease` / `ease-out`，避免夸张的回弹效果

#### 无障碍

```css
@media (prefers-reduced-motion: reduce) {
  .transition,
  .transition-all,
  .transition-transform {
    transition: none;
  }
}
```

用户开启"减少动态效果"时，应关闭非必要过渡。

#### 说明

- 布局基线不主动添加动画
- 动效应短、可预期，避免影响阅读
- 只对会被用户操作触发的状态加过渡，静态元素不加
