### icon

图标由独立的 `icons` web 包提供，使用 `icon-*` 类名，配合 `vg-icon` 统一基线。

#### 示例

```html
<i class="vg-icon ic-home" aria-hidden="true"></i>
<i class="vg-icon ic-search"></i>
```

#### 尺寸

| 类名 | 字号 |
| --- | --- |
| `icon-size-xs` | 12px |
| `icon-size-sm` | 14px |
| `icon-size-md` | 16px |
| `icon-size-lg` | 20px |
| `icon-size-xl` | 24px |
| `icon-size-xxl` | 28px |

#### 旋转

```html
<i class="vg-icon ic-rotate icon-spin" aria-hidden="true"></i>
```

`icon-spin` 用于加载态，遵循 `prefers-reduced-motion` 时可关闭。

#### 说明

- 图标字体由外部包提供，本仓库只负责尺寸、对齐与动画
- 图标默认 `vertical-align: middle`，与文字基线对齐
- 仅图标按钮需要外层 `aria-label`，装饰图标加 `aria-hidden="true"`
- 图标颜色继承 `currentColor`，通过文字颜色控制
