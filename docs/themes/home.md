# 主题（themes）

样式库内置 `light` 与 `dark` 两套主题，通过根节点 class 切换。

## 主题入口

- `styles/themes/light.scss`：浅色主题（`@mixin theme`）
- `styles/themes/dark.scss`：深色主题（`@mixin theme`）
- `styles/funxdocs.scss`：文档站按 `.light` / `.dark` 作用域展开主题

## 切换方式

在根节点或页面容器上添加 class：

```html
<!-- 浅色 -->
<body class="light">

<!-- 深色 -->
<body class="dark">
```

主题变量定义在 `:root`，切换 class 后由作用域内的覆盖规则生效。

### 运行时切换

```ts
const root = document.documentElement;
root.classList.toggle("dark", isDark);
root.classList.toggle("light", !isDark);
localStorage.setItem("theme", isDark ? "dark" : "light");
```

- 首屏渲染前读取 `localStorage`，避免闪烁
- 同时给 `html` 与 `body` 加 class，兼容不同层级的选择器
- 文档站顶部开关即使用这套逻辑

## 主题变量

| 变量 | 说明 |
| --- | --- |
| `--theme-brand` | 品牌色 |
| `--theme-warn` | 警告色 |
| `--theme-error` | 错误色 |
| `--theme-info` | 信息色 |
| `--color-*` | 文本/背景/边框色阶 |
| `--radius-*` | 圆角 |

### 暗色覆盖示例

```css
.dark {
  --color-gray-900: #f8f8f8;
  --color-gray-700: #c9d1ce;
  --bg-white: #0f1413;
  --bg-gray-50: #161c1a;
}
```

- 暗色主题只覆盖变量，不复制整套组件样式
- 覆盖时保持语义不变：`--color-gray-900` 在两种主题下都是"最深的文字色"

## 新增主题

1. 在 `styles/themes/` 下新建 `xxx.scss`，导出 `@mixin theme`
2. 在 `styles/funxdocs.scss` 里 `@use` 并挂到对应作用域 class
3. 只覆盖需要的变量，未覆盖的继承 `:root` 默认值
4. 在 `docs/themes/home.md` 与本文档同步说明

## 常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 切换后部分区域不变 | 该区域样式写死了颜色 | 改为 `var(--…)` |
| 切换闪烁 | class 在 JS 加载后才加 | 在 `<head>` 内联脚本尽早设置 |
| 暗色下对比度不足 | 直接复用浅色变量 | 补充 `.dark` 覆盖并检查对比度 |

## 相关文档

- 整页组合预览：`/themes/preview`（HeaderDoc + AsideDoc + Doc + Footer）
- Markdown 渲染：`/themes/markdown`（标题、列表、表格、代码块与引用）
- 颜色与色阶：`/ele/color`
- 字号与排版：`/ele/typography`
- 样式架构：`docs/dev/scss-architecture.md`
