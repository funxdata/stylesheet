### cards

卡片用于承载一组相关信息，支持标题、描述、操作和封面。

#### 示例

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">品牌升级</p>
    <p class="vg-card-text">2026 年度品牌项目，包含主视觉与延展素材。</p>
  </div>
</div>
```

#### 带操作

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">品牌升级</p>
    <p class="vg-card-text">2026 年度品牌项目，包含主视觉与延展素材。</p>
    <div class="row">
      <button class="vg-btn btn-type-brand btn-size-sm" type="button">查看</button>
      <button class="vg-btn btn-size-sm" type="button">归档</button>
    </div>
  </div>
</div>
```

#### 卡片列表

```html
<div class="vg-cards row">
  <div class="vg-card pcol-8">…</div>
  <div class="vg-card pcol-8">…</div>
</div>
```

- `vg-cards` 作为容器，子卡片用栅格控制宽度
- 列表内卡片保持等高，标题过长时截断而不是撑高

#### 可点击卡片

```html
<a class="vg-card" href="/projects/brand">
  <div class="vg-card-body">
    <p class="vg-card-title">品牌升级</p>
    <p class="vg-card-text">2026 年度品牌项目</p>
  </div>
</a>
```

- 整卡可点击时用 `<a>` 或 `<button>` 承载语义，不要只加 `cursor: pointer`
- 卡片内的独立操作按钮需要阻止冒泡，避免触发整卡跳转

#### 类名

- `vg-card`：卡片容器
- `vg-card-body`：内容区
- `vg-card-title` / `vg-card-text`：标题与描述
- `vg-cards`：多个卡片的容器
- `vg-card-tables`：卡片内的表格区域

#### 注意

- 卡片只承载一个主题，不要把多个不相关内容塞进同一张卡
- 封面图使用固定宽高比，避免图片加载后布局跳动
- 卡片内操作不超过两个，更多操作收进下拉菜单

#### 卡片变体

`card.scss` 里沉淀了多个业务场景卡片，按场景选用：

| 类名 | 场景 |
| --- | --- |
| `vg-card` | 基础卡片（标题 + 描述 + 操作） |
| `vg-cards` | 卡片列表容器（`-header` / `-body` / `-footer` / `-teams`） |
| `vg-card-task` | 任务卡片 |
| `vg-card-role` | 角色 / 权限卡片 |
| `vg-card-steps` | 步骤卡片 |
| `vg-card-comment` | 评论卡片（`-header` / `-body`） |
| `vg-card-code` | 代码片段卡片 |
| `vg-card-banner-manage` | 管理端 Banner 卡片 |
| `vg-card-tip` | 提示卡片 |
| `vg-card-tables` | 卡片内表格 |
| `cards-content-img` | 图片素材卡片（`cards-img-images` / `cards-img-name` / `cards-img-tip`） |
| `cards-content-files` | 文件卡片（`images` / `names` / `toolicons`） |
| `cards-content-material` | 素材卡片 |

变体只复用卡片的容器、圆角、阴影与内边距，内部结构按各自场景扩展；不要在一个页面里混用超过两种变体。
