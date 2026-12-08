### link

链接用于页面跳转与行内操作，使用 `vg-link`。

#### 示例

```html
<a class="vg-link" href="/ele/color">查看颜色文档</a>
<a class="vg-link block" href="/guide/usage">块级链接</a>
```

#### 状态

| 状态 | 表现 |
| --- | --- |
| 默认 | 品牌色 + 下划线 |
| `:hover` | 品牌色提亮 |
| `:active` | 品牌色加深 |
| `block` | 独占一行 |

#### 类名

- `vg-link`：行内链接
- `vg-link block`：块级链接

#### 与按钮的区分

- 跳转页面、锚点、外部地址 → 使用 `<a class="vg-link">`
- 触发动作（提交、删除、打开弹窗） → 使用 `<button class="vg-btn">`
- 行内操作文字链接可以去掉下划线，但要保留足够的点击区域与对比度

#### 无障碍

- 链接文字要能独立说明去向，避免"点击这里"
- 新窗口打开时加 `target="_blank"` 与 `rel="noopener"`
- 仅图标链接需要 `aria-label`
- 不要用 `<a>` 包裹块级内容模拟按钮，键盘与屏幕阅读器语义会混乱
