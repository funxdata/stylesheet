### aside

侧边栏承载导航与菜单，文档站使用 `vg-asides-doc`，通用后台使用 `vg-asides`。

#### 文档侧栏

```html
<aside class="vg-asides-doc">
  <div class="vg-asides-menus">
    <div class="vg-asides-menus-content">
      <a href="/ele/color" class="menu-item select">颜色</a>
      <a href="/ele/typography" class="menu-item">排版</a>
    </div>
  </div>
</aside>
```

#### 通用侧栏

```html
<aside class="vg-asides">
  <div class="vg-asides-logo">品牌</div>
  <div class="vg-asides-menus">
    <div class="vg-asides-menus-content">
      <div class="vg-menus-visible">
        <div class="bars-title">分组标题</div>
        <div class="bars-content">
          <a class="bars-item select" href="#">菜单项</a>
        </div>
      </div>
    </div>
    <div class="vg-asides-toggle">折叠</div>
  </div>
</aside>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-asides-doc` | 文档站侧栏（固定宽度、独立滚动） |
| `vg-asides` | 通用侧栏容器 |
| `vg-asides-logo` | 侧栏顶部品牌区 |
| `vg-asides-menus` | 菜单容器 |
| `vg-asides-menus-content` | 菜单内容区 |
| `vg-menus-visible` | 可折叠分组（`show` 控制展开） |
| `bars-title` / `bars-content` | 分组标题与内容 |
| `vg-asides-toggle` | 折叠开关 |

#### 状态

- 分组展开使用 `show` 类
- 当前项使用 `select`
- 折叠时只保留图标，展开后显示文字

#### 使用建议

- 侧栏宽度固定，内容区独立滚动，不要随页面整体滚动
- 菜单层级不超过两级
- 折叠状态持久化到本地存储，避免每次刷新重置
- 窄屏下侧栏改为抽屉或浮层
