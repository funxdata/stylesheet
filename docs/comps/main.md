### main

主内容区承载页面主体，文档站使用 `vg-main-doc`，后台管理布局使用 `vg-mains`。

#### 文档主内容

```html
<main class="vg-main-doc">
  <div class="markdown-body">
    <!-- 文档内容 -->
  </div>
</main>
```

#### 后台主内容

```html
<main class="vg-mains">
  <!-- 列表、表单等内容 -->
</main>
```

#### 类名

| 类名 | 说明 |
| --- | --- |
| `vg-main-doc` | 文档主内容：相对定位、`height: 100vh`、顶部预留 6.5rem、纵向滚动、自定义滚动条 |
| `vg-mains` | 后台主内容：`height: 100vh`、`overflow: hidden`，配合 flex 布局使用 |

#### 说明

- `vg-main-doc` 的顶部内边距用于避让固定页头
- `vg-mains` 使用 `overflow: hidden` 是为了修复 flex 子项撑破父容器宽度的问题，内部滚动交给具体列表容器
- 主内容宽度由外层栅格或 `max-width` 控制，不要在主内容上写死像素宽度
- 滚动容器只保留一层，避免出现嵌套滚动条

#### 相关

- 页面骨架：`/themes/doc`
- 页头：`/comps/header`
- 侧栏：`/comps/aside`

#### 样式补充（2026-12）

- `vg-main-doc` 窄屏（≤768px）顶部留白由 `6.5rem` 降为 `5.5rem`
- 滚动只保留一层，内部列表自行滚动
