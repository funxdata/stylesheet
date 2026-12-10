# Chat 消息扩展

推理过程、工具调用、引用来源、错误、加载与消息编辑。

## tpl_chat_reasoning

```html
<details class="tpl-chat-reasoning p-2 rounded-lg" open>
  <summary class="flex items-center gap-2 text-sm text-muted-foreground">
    <i class="vg-icon icon-tip"></i>
    <span>思考过程</span>
    <span>(3s)</span>
  </summary>
  <div class="text-sm mt-2">先检查按钮文字色是否跟随主题变量反转，再看背景色是否有覆盖。</div>
</details>
```

| 字段 | 说明 |
| --- | --- |
| `title` | 标题，默认「思考过程」 |
| `content` | 推理内容，支持 HTML |
| `duration` | 耗时文案 |
| `open` | 默认展开 |

## tpl_chat_tool_call

```html
<div class="tpl-chat-tool-call p-2 rounded-lg" data-status="success">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <i class="vg-icon icon-setting-horizontal"></i>
      <span class="text-sm font-medium">search_styles</span>
    </div>
    <span class="font-size-12 text-muted-foreground">已完成 · 120ms</span>
  </div>
  <pre class="text-sm mt-2"><code>{ "query": "btn-type-brand hover" }</code></pre>
  <div class="text-sm mt-2">找到 <code>styles/element/button.scss</code> 中的 hover 规则。</div>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `name` | 工具名 |
| `status` | `running` / `success` / `error` |
| `args` / `result` | 调用参数与结果 |
| `duration` | 耗时文案 |

## tpl_chat_sources

```html
<div class="tpl-chat-sources p-2 rounded-lg">
  <p class="text-sm font-medium">引用来源</p>
  <ol class="flex flex-col gap-2 mt-2">
    <li class="text-sm"><a href="#">1. 主题变量说明</a><p class="font-size-12 text-muted-foreground">暗色主题通过 html.dark 覆盖 --color-* 变量。</p></li>
    <li class="text-sm"><a href="#">2. 按钮样式</a><p class="font-size-12 text-muted-foreground">彩底按钮使用固定高对比文字。</p></li>
  </ol>
</div>
```

## tpl_chat_error

```html
<div class="tpl-chat-error p-2 rounded-lg" role="alert">
  <div class="flex items-center gap-2">
    <i class="vg-icon icon-tip"></i>
    <span class="text-sm">生成失败，请重试。</span>
  </div>
  <button class="vg-btn btn-size-sm mt-2" type="button" data-chat-action="retry">重试</button>
</div>
```

## tpl_chat_loading

```html
<div class="tpl-chat-loading flex items-center gap-2 p-2 text-sm text-muted-foreground">
  <i class="vg-icon icon-tip icon-spin"></i>
  <span>正在思考…</span>
</div>
```

## tpl_chat_edit_composer

编辑已发送的用户消息，保存时可提示丢弃后续回复。

```html
<div class="tpl-chat-edit-composer flex flex-col gap-2 p-2 rounded-lg">
  <textarea class="vg-textarea-value" rows="3">帮我用 template 组合一个聊天页。</textarea>
  <p class="font-size-12 text-muted-foreground">保存后将丢弃 2 条回复</p>
  <div class="flex justify-end gap-2">
    <button class="vg-btn btn-size-sm" type="button">取消</button>
    <button class="vg-btn btn-type-brand btn-size-sm" type="button">保存</button>
  </div>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `value` | 编辑中的消息内容 |
| `discardedReplies` | 保存后丢弃的回复数量 |
