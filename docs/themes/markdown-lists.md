# 列表与表格

属于 [Markdown 渲染示例](/themes/markdown) 模块，用于检查列表嵌套与表格排版。

## 列表

### 无序列表

- 基础样式
- 嵌套列表
  - 二级条目
  - 二级条目
    - 三级条目
- 最后一项

### 有序列表

1. 打开文档
2. 选择主题
3. 预览整页

嵌套有序列表会切换编号样式（小写罗马数字 / 小写字母）：

1. 第一层
   1. 第二层
      1. 第三层
2. 回到第一层

### 任务列表

- [x] 完成 Markdown 基础样式
- [x] 覆盖代码块
- [X] 拆分渲染示例子页
- [ ] 补充更多媒体示例

### 定义列表

定义列表由原始 HTML 输出（marked 默认不生成 `<dl>`），样式已由 `funxmark.css` 覆盖：

<dl>
  <dt>Tokenizer</dt>
  <dd>把输入文本切分为 token 的组件。</dd>
  <dt>Renderer</dt>
  <dd>把 token 渲染为排版的组件。</dd>
</dl>

## 表格

| 变量 | 浅色 | 暗色 | 用途 |
| --- | --- | --- | --- |
| `--fm-fg` | 深色文字 | 浅色文字 | 标题与强调 |
| `--fm-fg-body` | 正文文字 | 正文文字 | 段落 |
| `--fm-fg-muted` | 次要文字 | 次要文字 | 引用、脚注 |
| `--fm-code-bg` | 固定深色 | 固定深色 | 代码块 |

### 表格对齐

| 左对齐 | 居中 | 右对齐 |
| :--- | :---: | ---: |
| 内容 | 内容 | 100.00 |
| 内容 | 内容 | 2,486.50 |

### 长表格横向滚动

当列较多或内容较长时，表格保持 `width: max-content` 并横向滚动，不压缩单元格：

| 模块 | 源码文件 | 产物 | 依赖 | 引入方式 | 说明 |
| --- | --- | --- | --- | --- | --- |
| funxmark | `styles/funxmark.scss` | `assets/funxmark.css` | 无 | `<link rel="stylesheet">` | 独立 Markdown 排版样式，可单独引入任意项目 |
| funxui | `styles/funxui.scss` | `assets/funxui.css` | 无 | `<link rel="stylesheet">` | 基础组件、元素与页面模板语义类 |
| funxdocs | `styles/funxdocs.scss` | `assets/funxdocs.css` | 与 funxui 配合 | `<link rel="stylesheet">` | 文档站布局与预览工具栏 |
| funxchat | `styles/funxchat.scss` | `assets/funxchat.css` | 与 funxui 配合 | `<link rel="stylesheet">` | Chat 页面模板与主题 |
