### image

图片展示与预览。图片本身使用原生 `<img>`，预览层使用 `vg-image-preview`。

#### 示例

```html
<img src="/assets/logo.png" alt="funxdata" width="120" />
```

```html
<!-- 图片预览层（全屏浮层，在文档中于预览框内静态呈现） -->
<div class="vg-image-preview">
  <i class="vg-icon icon-close vg-image-preview-close" aria-label="关闭预览"></i>
  <img class="vg-image-preview-img" src="/assets/logo.png" alt="预览图" />
</div>
```

#### 预览层结构

| 类名 | 说明 |
| --- | --- |
| `vg-image-preview` | 全屏遮罩层（固定定位、模糊背景） |
| `.hidden` | 关闭状态（隐藏预览层） |
| `vg-image-preview-close` | 右上角关闭按钮 |
| `vg-image-preview-img` | 预览图片 |
| `vg-image-preview-btn` | 底部操作按钮 |
| `vg-image-preview-aside` | 右侧信息栏（含 `-header` / `-body`） |
| `vg-pdf` | 预览 PDF 时的容器 |

#### 说明

- 预览层是 `position: fixed` 的全屏层，打开时建议锁定页面滚动
- 遮罩背景为半透明黑 + `backdrop-filter` 模糊，确保图片主体突出
- 图片需要 `alt` 文本；纯装饰图用 `alt=""`
- 大图加载前给出占位尺寸，避免布局跳动
- 支持缩放时，缩放按钮放在 `vg-image-preview-btn` 内，并同步显示当前比例

#### 无障碍

- 预览层设置 `role="dialog"` 与 `aria-modal="true"`
- `Esc` 关闭预览，焦点在打开与关闭时回到触发元素
- 关闭按钮必须有可访问名称（`aria-label` 或文字）

#### 样式补充（2026-12）

- 缩放：`.reduce` / `.increase`，与 `.vg-image-preview-btn` 组合
- PDF 预览：`.vg-pdf` 容器（内部缩放 0.8、最大宽度 1200）
- 信息侧栏：`.vg-image-preview-aside`（`-header` / `-body` / `.text-item` / `.title` / `.space`）
- 关闭按钮尺寸由 `--vg-image-preview-close-size` 控制（默认 2.75rem）
