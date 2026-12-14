# 代码与高亮

属于 [Markdown 渲染示例](/themes/markdown) 模块，用于检查行内代码、代码块与语法高亮。

## 行内代码

使用 `funxmark.css` 与 `--fm-code-bg` 的组合；行内代码的浅底跟随主题，
不像代码块那样固定深色。

## TypeScript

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

// 注释：暗色主题只覆盖变量
export const messageCount = (list: ChatMessage[]): number => list.length;
```

## CSS

```css
.tpl-chat-composer {
  padding: 0.75rem 1.25rem 1.25rem;
  background-color: var(--bg-white);
  border: 1px solid var(--border-color-200);
  border-radius: 1rem;
}

.tpl-chat-composer > div:focus-within {
  border-color: var(--theme-brand);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--theme-brand) 12%, transparent);
}
```

## JSON

```json
{
  "name": "Fable 5.1",
  "meta": "128k",
  "supports": ["streaming", "tools", "vision"]
}
```

## Shell

```bash
deno task view --port 8864 --no-open
deno task build:funxui
deno task build:funxdocs
deno task build:funxmark
```

## HTML

```html
<div class="tpl-page" data-page="material">
  <header class="tpl-page-header">
    <div class="tpl-page-heading">
      <h5 class="tpl-page-title">素材管理</h5>
    </div>
  </header>
</div>
```

## 长行横向滚动

```text
这是一个用于测试横向滚动的长代码行：const message = "markdown code block should scroll horizontally when the content is wider than the container"; console.log(message);
```

## 键盘按键

<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> 打开命令面板，<kbd>Esc</kbd> 关闭当前浮层。
