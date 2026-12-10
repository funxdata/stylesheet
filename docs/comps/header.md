### header

页头承载品牌、一级导航与全局操作，文档站使用 `vg-headers-doc`，预览类页面使用 `vg-headers-preview`。

#### 文档页头

```html
<header class="vg-headers-doc">
  <a class="logo" href="/">
    <img src="/assets/logo.png" alt="funxdata" />
    <span class="name">Piksel UI</span>
  </a>
  <nav class="nav">
    <a class="nav-li select" href="/guide" aria-current="page">指南</a>
    <a class="nav-li" href="/ele">元素</a>
    <a class="nav-li" href="/comps">组件</a>
  </nav>
  <div class="vg-headers-doc-actions">
    <button class="vg-btn btn-size-sm" type="button">登录</button>
  </div>
</header>
```

#### 预览页头

```html
<div class="vg-headers-preview-container">
  <div class="vg-headers-preview">
    <div class="vg-headers-preview-logo">
      <img class="logo" src="/assets/logo.png" alt="" />
    </div>
    <div class="vg-headers-preview-title">页面标题</div>
  </div>
  <div class="vg-headers-preview-menu-box">
    <div class="vg-headers-preview-menu-container">菜单</div>
  </div>
  <div class="vg-headers-preview-overlay"></div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-headers-doc` | 文档站页头 |
| `vg-headers-doc-actions` | 右侧操作区（与导航一起使用） |
| `vg-headers-preview-container` | 预览页头容器（含遮罩） |
| `vg-headers-preview` | 预览页头主体 |
| `vg-headers-preview-logo` / `-title` | 品牌与标题 |
| `vg-headers-preview-menu-box` / `-menu-container` | 移动端菜单面板 |
| `vg-headers-preview-overlay` | 菜单展开时的遮罩 |

#### 说明

- 页头固定在顶部，内容区通过 `padding-top` 或 `top` 让位
- 品牌区、导航、全局操作三段布局，导航居中或居右按站点决定
- 移动端收起导航，通过菜单面板 + 遮罩展开
- 菜单展开时锁定页面滚动，`Esc` 或点击遮罩关闭

#### 样式补充（2026-12）

- `.vg-headers-doc`：`.logo`（图片 + `.name`）、`.nav`（`.nav-li.select` 表示当前项）
- 预览页头：`vg-headers-preview-container` 内含 `-logo`、`-title`、`-menu-box`、`-menu-container`、`-overlay`
- 移动端菜单展开时容器增加 `select` 状态，遮罩显示
- 品牌区可使用 `.vg-avatar.avatar-size-lg` 承载头像型 Logo
