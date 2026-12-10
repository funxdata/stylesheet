# Chat 输入区（composer）

消息输入、模型选择与快捷建议。

## tpl_chat_composer

```html
<div class="tpl-chat-composer p-3">
  <div class="flex flex-col gap-2 p-3 rounded-xl">
    <div class="flex flex-wrap gap-2">
      <div class="tpl-chat-attachment flex items-center gap-2 p-2 rounded-lg">
        <i class="vg-icon icon-file-info"></i>
        <div class="flex flex-col">
          <span class="text-sm">需求说明.docx</span>
          <span class="font-size-12 text-muted-foreground">120 KB</span>
        </div>
      </div>
    </div>
    <textarea class="vg-textarea-value" rows="2" placeholder="输入消息…"></textarea>
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="添加附件">
          <i class="vg-icon icon-plus"></i>
        </button>
        <button class="vg-btn btn-size-sm" type="button">Fable 5.1 <i class="vg-icon icon-down"></i></button>
        <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="语音输入">
          <i class="vg-icon icon-microphone"></i>
        </button>
      </div>
      <button class="vg-btn btn-type-brand btn-size-sm" type="button">发送</button>
    </div>
  </div>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `placeholder` / `value` | 输入提示与初始值 |
| `attachments` | 待发送附件 |
| `model` | 当前模型 |
| `streaming` | 为 `true` 时主按钮显示「停止」 |

## tpl_chat_model_selector

```html
<div class="vg-dropdowns-modules">
  <div class="vg-dropdowns-title">
    <button class="vg-btn btn-size-sm" type="button">
      <span class="mr-4">Fable 5.1</span>
      <i class="vg-icon icon-down"></i>
    </button>
  </div>
  <ul class="vg-dropdowns-content hide">
    <li class="vg-dropdowns-li"><span>Fable 5.1</span><span class="font-size-12 text-muted-foreground">128k</span></li>
    <li class="vg-dropdowns-li"><span>Fable 5.0</span><span class="font-size-12 text-muted-foreground">64k</span></li>
  </ul>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `name` / `meta` | 当前模型与说明 |
| `options` | 可选模型列表，渲染到 `.vg-dropdowns-content` |

## tpl_chat_suggestions

```html
<div class="flex flex-wrap gap-2 justify-center">
  <button class="vg-btn btn-size-sm" type="button">
    <i class="vg-icon icon-tip mr-4"></i>
    帮我设计一个聊天页
  </button>
  <button class="vg-btn btn-size-sm" type="button">
    <i class="vg-icon icon-grid mr-4"></i>
    列出可用组件
  </button>
  <button class="vg-btn btn-size-sm" type="button">
    <i class="vg-icon icon-sun mr-4"></i>
    检查暗色模式
  </button>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `title` | 建议文案 |
| `prompt` | 点击后填入的内容 |
| `icon` | 可选图标 |
