# 图片与媒体

属于 [Markdown 渲染示例](/themes/markdown) 模块，用于检查图片、宽高限制与图注排版。

## 图片

![funxdata logo](/assets/logo.png)

图片默认限制最大宽度为容器宽度，并带轻微圆角：

![funxdata logo 小图](/assets/logo.png)

## 图注

`figure` 与 `figcaption` 由原始 HTML 输出（marked 默认不生成 figure），
图注居中并使用弱化文字色：

<figure>
  <img src="/assets/logo.png" alt="funxdata">
  <figcaption>图 1 · funxdata 品牌标志</figcaption>
</figure>

## 图片对齐

带 `align="right"` / `align="left"` 的图片会保留对应一侧的留白，供文字环绕：

<img src="/assets/logo.png" alt="funxdata" align="left">

图片左侧留白后，文字可以沿右侧排列。这里用于检查 `img[align="left"]` 的外边距规则是否生效，
文字较长时会在下一行继续排列，直到图片高度结束。

<div style="clear: both;"></div>

## 窄屏适配

图片在窄屏（≤768px）下随容器等比缩小，不产生横向滚动条。
