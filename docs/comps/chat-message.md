# Chat 消息（message）

消息容器、消息片段、操作栏、分支切换与附件消息。

## tpl_chat_message

消息按角色左右排列：用户靠右，助手 / 系统靠左。助手消息默认带操作栏。

```html
<div class="flex justify-end">
  <article class="tpl-chat-message flex flex-col gap-2" data-role="user">
    <div class="flex items-center gap-2">
      <span class="vg-avatar avatar-size-sm"><span class="vg-avatar-bg">U</span></span>
      <span class="text-sm font-medium">你</span>
      <span class="font-size-12 text-muted-foreground">10:24</span>
    </div>
    <div class="tpl-chat-bubble p-3 rounded-xl">
      <p class="text-sm">帮我用 template 组合一个聊天页。</p>
    </div>
  </article>
</div>

<div class="flex justify-start">
  <article class="tpl-chat-message flex flex-col gap-2" data-role="assistant">
    <div class="flex items-center gap-2">
      <span class="vg-avatar avatar-size-sm"><span class="vg-avatar-bg">AI</span></span>
      <span class="text-sm font-medium">助手</span>
      <span class="font-size-12 text-muted-foreground">10:25</span>
    </div>
    <div class="tpl-chat-bubble p-3 rounded-xl">
      <p class="text-sm">用 chattpl 打底，再把线程、消息、输入区拼进来即可。</p>
    </div>
    <div class="tpl-chat-action-bar flex items-center gap-2">
      <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="复制"><i class="vg-icon icon-file-info"></i></button>
      <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="重新生成"><i class="vg-icon icon-arrow-up"></i></button>
      <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="有帮助"><i class="vg-icon icon-star"></i></button>
      <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="没帮助"><i class="vg-icon icon-close"></i></button>
    </div>
  </article>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `role` | `user` / `assistant` / `system` |
| `content` | 纯文本内容 |
| `parts` | 结构化片段，优先于 `content` |
| `attachments` | 消息内附件 |
| `actions` | `false` 可隐藏助手操作栏 |
| `branches` | `{ index, count }`，渲染分支切换器 |

## tpl_chat_message_part

支持文本、代码、图片、文件、工具、推理与来源。

```html
<div class="tpl-chat-bubble p-3 rounded-xl">
  <p class="text-sm">下面是一个代码片段：</p>
  <pre class="tpl-chat-code p-2 rounded-lg text-sm"><code class="language-ts">type Part = { type: "text"; text: string }</code></pre>
  <img class="tpl-chat-image rounded-lg" src="/assets/logo.png" alt="示意图" />
</div>
```

| `type` | 说明 |
| --- | --- |
| `text` | 普通文本 |
| `code` | 代码块，支持 `language` |
| `image` | 图片，支持 `src` / `alt` |
| `file` | 文件附件，复用 `tpl_chat_attachment` |
| `tool` | 工具调用，复用 `tpl_chat_tool_call` |
| `reasoning` | 推理过程，复用 `tpl_chat_reasoning` |
| `sources` | 引用来源，复用 `tpl_chat_sources` |

## tpl_chat_action_bar

```html
<div class="tpl-chat-action-bar flex items-center gap-2">
  <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="复制"><i class="vg-icon icon-file-info"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="重新生成"><i class="vg-icon icon-arrow-up"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="有帮助"><i class="vg-icon icon-star"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="没帮助"><i class="vg-icon icon-close"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="更多"><i class="vg-icon icon-dots"></i></button>
</div>
```

## tpl_chat_branch_picker

多条候选回复时用于切换分支。

```html
<div class="tpl-chat-branch-picker flex items-center gap-2 font-size-12 text-muted-foreground">
  <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="上一条">‹</button>
  <span>2 / 3</span>
  <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="下一条">›</button>
</div>
```

## tpl_chat_attachment

```html
<div class="tpl-chat-attachment flex items-center gap-2 p-2 rounded-lg">
  <i class="vg-icon icon-file-info"></i>
  <div class="flex flex-col">
    <span class="text-sm">品牌规范.pdf</span>
    <span class="font-size-12 text-muted-foreground">2.4 MB · 18 页</span>
  </div>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `name` / `size` | 文件名与大小 |
| `kind` | `image` / `document` / `file` / `audio`，决定图标 |
| `pages` | 文档页数 |
| `url` | 可选下载地址 |
