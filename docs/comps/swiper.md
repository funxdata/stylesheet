### swiper

轮播用于展示一组可切换的卡片或图片，使用 `vg-swiper`，内部结构对齐 Swiper 的类名约定。

#### 示例

```html
<div class="vg-swiper">
  <div class="swiper-wrapper">
    <div class="swiper-slide item">第一页</div>
    <div class="swiper-slide item">第二页</div>
    <div class="swiper-slide item">第三页</div>
  </div>
  <div class="swiper-pagination">
    <span class="swiper-pagination-bullet swiper-pagination-bullet-active"></span>
    <span class="swiper-pagination-bullet"></span>
  </div>
  <div class="swiper-button-prev"></div>
  <div class="swiper-button-next"></div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-swiper` | 轮播容器 |
| `swiper-wrapper` | 滑动轨道 |
| `swiper-slide` / `.item` | 单页 |
| `swiper-pagination` | 分页指示器 |
| `swiper-pagination-bullet` | 指示点 |
| `swiper-pagination-bullet-active` | 当前页 |
| `swiper-button-prev` / `-next` | 前后切换按钮 |

#### 说明

- 样式只负责外观，滑动行为由 Swiper 实例或业务逻辑驱动
- 分页点、切换按钮按需显示，同一区域不要同时出现两套导航
- 自动播放间隔不短于 5 秒，鼠标悬停时暂停
- 移动端优先手势滑动，隐藏左右按钮

#### 无障碍

- 容器设置 `aria-roledescription="carousel"`
- 切换按钮提供 `aria-label`（上一张 / 下一张）
- 自动播放提供暂停按钮，并遵循 `prefers-reduced-motion`
- 图片页需要 `alt` 文本
