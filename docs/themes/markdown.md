# Markdown 渲染

本页用于检查 `funxmark.css` 对 Markdown 的完整渲染效果，重点覆盖标题层级、正文排版、
列表、表格、引用与代码区域。页面内容由 `marked` 解析后注入 `.markdown-body`。

## 标题层级

### 三级标题

#### 四级标题

##### 五级标题

###### 六级标题

## 正文与行内元素

普通段落使用 `--fm-fg-body`，强调文本会加粗，**这是加粗**，*这是斜体*，
~~这是删除线~~，`这是行内代码`。

链接使用品牌色：[查看主题说明](/themes/home)。也可以使用键盘标记
<kbd>Ctrl</kbd> + <kbd>C</kbd> 这样的组合键。

> 引用块用于补充说明。
>
> 支持多段引用，并跟随主题变量切换颜色。

## 列表

### 无序列表

- 基础样式
- 嵌套列表
  - 二级条目
  - 二级条目
- 最后一项

### 有序列表

1. 打开文档
2. 选择主题
3. 预览整页

### 任务列表

- [x] 完成 Markdown 基础样式
- [x] 覆盖代码块
- [ ] 补充更多媒体示例

## 表格

| 变量 | 浅色 | 暗色 | 用途 |
| --- | --- | --- | --- |
| `--fm-fg` | 深色文字 | 浅色文字 | 标题与强调 |
| `--fm-fg-body` | 正文文字 | 正文文字 | 段落 |
| `--fm-code-bg` | 固定深色 | 固定深色 | 代码块 |

## 代码区域

### TypeScript

```ts
type ChatMessage = {
  id?: string;
  role: "user" | "assistant" | "system";
  content?: string;
  createdAt?: string;
};

const applyTheme = (dark: boolean): void => {
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.classList.toggle("light", !dark);
};
```

### CSS

```css
.tpl-chat-composer {
  padding: 0.75rem 1.25rem 1.25rem;
  background-color: var(--bg-white);
  border: 1px solid var(--border-color-200);
  border-radius: 1rem;
}
```

### JSON

```json
{
  "name": "Fable 5.1",
  "meta": "128k",
  "supports": ["streaming", "tools", "vision"]
}
```

### Shell

```bash
deno task view --port 8864 --no-open
deno task build:funxui
deno task build:funxdocs
```

### 长行横向滚动

```text
这是一个用于测试横向滚动的长代码行：const message = "markdown code block should scroll horizontally when the content is wider than the container"; console.log(message);
```

## 图片与媒体

![funxdata logo](/assets/logo.png)

## 分隔线

---

## 提示块

> **提示**：代码块使用固定的深色背景，避免在浅色 / 暗色主题下来回切换时影响阅读对比度。

> **注意**：表格与引用块的颜色跟随主题变量，只有代码区域保持固定深色。
