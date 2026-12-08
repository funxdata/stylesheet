### adaptation

通过 `row` / `rowcolumn`、`prow-*` / `pcol-*` 和 `flex1` 适配不同宽度。
表格、侧栏和主内容都使用同一套栅格单位，避免在业务里写死像素宽度。

#### 示例

```html
<div class="row pcol-16">
  <div class="pcol-8">左侧内容</div>
  <div class="pcol-8">右侧内容</div>
</div>
```

#### 常用类

- `row` / `rowcolumn`：横向/纵向排列
- `pcol-*` / `prow-*`：宽度/高度比例
- `flex1`：占据剩余空间
- `overflow-y`：内容超出时纵向滚动

#### 窄屏适配

```html
<!-- 桌面端左右分栏，窄屏改为纵向堆叠 -->
<div class="row rowcolumn-sm pcol-16">
  <aside class="pcol-4">侧栏</aside>
  <main class="pcol-12">主内容</main>
</div>
```

- 断点统一使用样式库的媒体查询变量，不要在业务里另写一套
- 窄屏下优先改为纵向排列，而不是压缩列宽
- 固定宽度只用于图标、头像等尺寸稳定的元素

#### 常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 内容溢出 | 子项缺少 `min-width: 0` | 给弹性子项加 `overflow-hidden` 或 `min-width:0` |
| 列宽不生效 | 父级不是 `row` | 确认容器带 `row` / `rowcolumn` |
| 滚动条错位 | 外层写了固定高度 | 用 `flex1` + `overflow-y` 交给布局容器管理 |

#### 建议

- 页面骨架（侧栏、主内容、页头）优先用栅格，局部微调再用间距工具类
- 同一页面里不要混用栅格宽度与像素宽度两套体系
- 表格在窄屏下优先允许横向滚动，而不是压缩列
