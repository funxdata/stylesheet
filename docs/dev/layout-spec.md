# 文档站布局规范

统一文档站（`index.html`）的布局、间距与字号。`view.html` 与 `developer.html` 已移除，样式统一由 `src/styles.ts` 加载。
样式实现集中在 `styles/base/docs.scss`，颜色/圆角/字号优先使用主题变量。

## 1. 页面结构

```
doc-shell（flex，padding-top: 4rem，height: 100vh）
├── doc-header（固定，height: 4rem，z-index: 20）
├── doc-aside（固定，top: 4rem，width: 16rem）
└── doc-main（margin-left: 16rem，flex: 1，height: calc(100vh - 4rem)）
    └── doc-content（max-width: 1100px，margin: 0 auto）
```

- 图标页（`/icons`）没有 aside，直接使用 `icons-page` 占满内容区。
- `/guide/home`（原首页）与 `/themes/*` 都使用 `aside + doc-main` 结构，由左侧菜单切换文档。

## 2. 间距

以 4px 为基准，常用值：

| 场景 | 值 |
| --- | --- |
| 页面上下内边距 | `2rem` / `3rem` |
| 页面左右内边距 | `1.5rem`（移动端 `1rem`） |
| 区块间距（标题与内容） | `1.5rem` |
| 卡片内边距 | `1rem` ~ `1.25rem` |
| 网格间距 | `0.75rem`（移动端 `0.5rem`） |
| 列表项间距 | `0.5rem` |

## 3. 字号

| 用途 | 大小 | 字重 |
| --- | --- | --- |
| 页面主标题 | `2rem` | 900 |
| 区块标题 | `1.25rem` | 600 |
| 正文 | `0.9375rem` | 400 |
| 辅助说明 | `0.875rem` | 400 |
| 卡片名称 | `0.75rem` | 400 |

行高：正文 `1.7`，标题 `1.25`，卡片名称 `1.4`。

## 4. 颜色

只使用主题变量，不写死色值：

- 主色：`--theme-brand`
- 文本：`--color-gray-900` / `--color-gray-700` / `--color-gray-500` / `--color-gray-400`
- 背景：`--bg-white` / `--bg-gray-50`
- 边框：`--border-color-100` / `--border-color-200`

`dark` 主题下由 `html[class="dark"]` 覆盖这些变量，页面无需单独适配。

## 5. 圆角与阴影

- 输入框/卡片：`0.625rem` ~ `0.75rem`
- 胶囊/头像：`9999px`
- 阴影：卡片默认不用阴影，hover 用边框与背景变化；浮层使用 `--box-shadow-md`

## 6. 网格

图标/组件网格统一：

```css
display: grid;
grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));
gap: 0.75rem;
```

移动端 `minmax(5.5rem, 1fr)`、`gap: 0.5rem`。

## 7. 交互

- 可点击卡片：`cursor: pointer`，hover 时边框变 `--theme-brand`、背景 `--bg-gray-50`、轻微上移 `translateY(-1px)`
- 过渡：`border-color .15s, background-color .15s, transform .15s`
- 聚焦：输入框 `focus-within` 时边框变品牌色并加 `0 0 0 3px rgba(0,189,129,.12)` 光晕

## 8. 响应式断点

| 断点 | 宽度 | 调整 |
| --- | --- | --- |
| `sm` | 576px | 页面左右内边距 `1rem`，网格 `minmax(5.5rem, 1fr)` |
| `md` | 768px | aside 可折叠/隐藏 |
| `lg` | 992px | 内容最大宽度 `1100px` |
| `xl` | 1200px | 保持内容居中 |

## 9. 图标页（`/icons`）规范

- 结构：标题 + 描述 + 搜索框 + 网格
- 图标页无 aside，`.icons-page` 占满内容区并**自身滚动**（`.doc-shell` 是
  `100vh` + `overflow: hidden`，网格高度远超视口，不在这里滚动会被裁掉）
- 搜索框高度 `2.5rem`，最大宽度 `24rem`，居中
- 网格项：图标 `1.75rem`、名称 `0.75rem`、上下 `1.25rem` / 左右 `0.75rem` 内边距
- 点击复制图标名，短暂高亮（`.is-copied`）
- 无匹配结果时显示一行居中的「没有匹配的图标」

## 10. 检查清单

- 页面内不出现写死的色值（除透明/阴影）
- 所有可点击元素有 hover 态
- 移动端（≤576px）不出现横向滚动
- 深色主题下文本与背景对比度正常
- 新增页面复用 `doc-shell / doc-aside / doc-main / doc-content` 结构
