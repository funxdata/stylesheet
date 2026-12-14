# Markdown 渲染示例

本页是 Markdown 渲染示例的总览入口，用文档站自身的渲染结果检查 `funxmark.css` 的
排版效果。示例内容按主题拆分为多个子页，方便逐项核对样式：

| 子页 | 路由 | 覆盖内容 |
| --- | --- | --- |
| 基础与行内排版 | `/themes/markdown-basic` | 标题层级、段落、强调、行内元素、链接、键盘按键、引用块、分隔线 |
| 列表与表格 | `/themes/markdown-lists` | 无序 / 有序 / 嵌套列表、任务列表、定义列表、表格与对齐 |
| 代码与高亮 | `/themes/markdown-code` | 行内代码、TypeScript / CSS / JSON / Shell 代码块、长行横向滚动 |
| 图片与媒体 | `/themes/markdown-media` | 图片、图像尺寸、图注 |
| 提示块与折叠 | `/themes/markdown-alerts` | 引用提示、GitHub 风格提示块、折叠块、脚注说明 |

模块的文件职责、Token 体系、规则分区与扩展方式见
[Markdown 模块规范与分析](/themes/markdown-guide)。

> 页面内容由 `marked` 解析后注入 `.markdown-body`，每页本身就是一个真实的渲染样例。

## 快速预览

普通段落使用 `--fm-fg-body`，强调文本会加粗，**这是加粗**，*这是斜体*，~~这是删除线~~，
`这是行内代码`。

| 变量 | 浅色 | 暗色 | 用途 |
| --- | --- | --- | --- |
| `--fm-fg` | 深色文字 | 浅色文字 | 标题与强调 |
| `--fm-fg-body` | 正文文字 | 正文文字 | 段落 |
| `--fm-code-bg` | 固定深色 | 固定深色 | 代码块 |

```ts
type ChatMessage = {
  id?: string;
  role: "user" | "assistant" | "system";
  content?: string;
};

const applyTheme = (dark: boolean): void => {
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.classList.toggle("light", !dark);
};
```

> **提示**：代码块使用固定的深色背景，避免在浅色 / 暗色主题下来回切换时影响阅读对比度。
