# 提示块与折叠

属于 [Markdown 渲染示例](/themes/markdown) 模块，用于检查引用块、GitHub 风格提示块、
折叠块与脚注说明。

## 引用块提示

> **提示**：代码块使用固定的深色背景，避免在浅色 / 暗色主题下来回切换时影响阅读对比度。

> **注意**：表格与引用块的颜色跟随主题变量，只有代码区域保持固定深色。

## GitHub 风格提示块

`.markdown-alert` 支持 `note` / `tip` / `important` / `warning` / `caution` 五类，
样式见 `funxmark.scss` 分区 13。marked 默认不会把 `[!NOTE]` 语法转成该结构，
可由渲染插件或业务直接输出以下 HTML：

<div class="markdown-alert markdown-alert-note">
  <p class="markdown-alert-title">Note</p>
  <p>补充说明：提示块左侧色条与标题颜色使用 --fm-info。</p>
</div>

<div class="markdown-alert markdown-alert-tip">
  <p class="markdown-alert-title">Tip</p>
  <p>小技巧：tip 类型使用 --fm-success 语义色。</p>
</div>

<div class="markdown-alert markdown-alert-important">
  <p class="markdown-alert-title">Important</p>
  <p>重要信息：与 note 共用 --fm-info 色条，标题更醒目。</p>
</div>

<div class="markdown-alert markdown-alert-warning">
  <p class="markdown-alert-title">Warning</p>
  <p>警告：warning 类型使用 --fm-warn 语义色。</p>
</div>

<div class="markdown-alert markdown-alert-caution">
  <p class="markdown-alert-title">Caution</p>
  <p>危险操作：caution 类型使用 --fm-danger 语义色。</p>
</div>

对应的 HTML 结构：

```text
<div class="markdown-alert markdown-alert-warning">
  <p class="markdown-alert-title">Warning</p>
  <p>说明文字</p>
</div>
```

## 折叠块

`details` / `summary` 会跟随主题变量，默认展开：

<details open>
  <summary>点击查看折叠内容</summary>
  <p>折叠块内部同样支持段落、列表与 <code>行内代码</code>。</p>
  <ul>
    <li>条目一</li>
    <li>条目二</li>
  </ul>
</details>

<details>
  <summary>默认收起的折叠块</summary>
  <p>summary 为 list-item，带鼠标手型光标。</p>
</details>

## 脚注说明

`funxmark.scss` 已提供 `.footnotes`、`[data-footnote-ref]` 与 `li:target` 的样式，
用于脚注区域的弱化排版与定位高亮；marked 默认不输出脚注结构，需要配合
`marked-footnote` 之类的插件使用。
