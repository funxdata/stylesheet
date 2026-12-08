### footer

页脚用于承载版权、说明与链接组，使用 `vg-footer`。

#### 示例

```html
<footer class="vg-footer">
  <span>© 2026 funxdata</span>
  <div class="vg-footer-links">
    <a href="#">隐私政策</a>
    <a href="#">服务条款</a>
    <a href="#">联系我们</a>
  </div>
</footer>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-footer` | 页脚容器（上边框、内边距、安全区适配） |
| `vg-footer-links` | 右侧链接组（自动换行） |

#### 说明

- 底部已适配 iOS 安全区：`padding-bottom` 叠加 `env(safe-area-inset-bottom)`
- 窄屏（≤576px）自动改为纵向排列，链接组换行
- 与 `/comps/header`、`/comps/main` 组合成页面骨架
- 页脚属于静态信息区，不要放需要高频操作的主按钮

#### 无障碍

- 使用语义标签 `<footer>`
- 链接组内的链接保持可聚焦，并保留 `:hover` 与 `:focus-visible` 反馈
- 版权年份使用文本而非图片
