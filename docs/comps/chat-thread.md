# Chat 会话（thread）

会话列表、线程头、欢迎页与整页线程骨架。

## tpl_chat_thread

整页骨架：左侧会话列表、右侧线程头 + 消息区 + 输入区。

```html
<div class="tpl-chat-thread" style="height: 380px">
  <aside class="tpl-chat-thread-list flex flex-col gap-2 p-3" aria-label="会话列表">
    <div class="flex items-center justify-between">
      <span class="font-medium">对话</span>
      <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="新建对话">
        <i class="vg-icon icon-plus"></i>
      </button>
    </div>
    <input class="vg-input input-size-sm" placeholder="搜索对话" />
    <button class="tpl-chat-thread-item is-active flex items-center justify-between p-2 rounded-lg text-left w-100%" type="button" aria-current="page">
      <span class="text-sm text-overflow">设计聊天页</span>
      <span class="font-size-12 text-muted-foreground">2m</span>
    </button>
    <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg text-left w-100%" type="button">
      <span class="text-sm text-overflow">组件组合规范</span>
      <span class="font-size-12 text-muted-foreground">1h</span>
    </button>
  </aside>

  <section class="flex flex-col flex-1">
    <header class="tpl-chat-thread-header flex items-center justify-between p-3">
      <div class="flex items-center gap-2">
        <span class="font-medium">设计聊天页</span>
        <span class="font-size-12 text-muted-foreground">4 条消息</span>
      </div>
      <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="更多">
        <i class="vg-icon icon-dots"></i>
      </button>
    </header>
    <div class="flex flex-col flex-1 gap-2 p-3 overflow-y">
      <div class="tpl-chat-welcome flex flex-col items-center justify-center gap-2 p-4 text-center">
        <i class="vg-icon icon-tip font-size-24"></i>
        <p class="font-medium">开始新的对话</p>
        <p class="text-sm text-muted-foreground">随便问点什么，或从下面的建议开始。</p>
      </div>
    </div>
    <div class="tpl-chat-composer p-3">
      <div class="flex flex-col gap-2 p-3 rounded-xl">
        <textarea class="vg-textarea-value" rows="2" placeholder="输入消息…"></textarea>
        <div class="flex items-center justify-between">
          <span class="text-sm text-muted-foreground">Fable 5.1</span>
          <button class="vg-btn btn-type-brand btn-size-sm" type="button">发送</button>
        </div>
      </div>
    </div>
  </section>
</div>
```

| 类名 | 说明 |
| --- | --- |
| `tpl-chat-thread` | 整页容器（flex，100% 宽高） |
| `tpl-chat-thread-list` | 左侧会话列表 |
| `tpl-chat-thread-item` | 会话项，`is-active` 表示当前会话 |
| `tpl-chat-thread-header` | 线程头（标题、模型、设置） |

## tpl_chat_thread_list / list_item

```html
<aside class="tpl-chat-thread-list flex flex-col gap-2 p-3" style="width: 15rem" aria-label="会话列表">
  <div class="flex items-center justify-between">
    <span class="font-medium">对话</span>
    <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="新建对话">
      <i class="vg-icon icon-plus"></i>
    </button>
  </div>
  <input class="vg-input input-size-sm" placeholder="搜索对话" />
  <div class="flex flex-col gap-2">
    <button class="tpl-chat-thread-item is-active flex items-center justify-between p-2 rounded-lg text-left w-100%" type="button">
      <span class="text-sm text-overflow">设计聊天页</span><span class="font-size-12 text-muted-foreground">2m</span>
    </button>
    <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg text-left w-100%" type="button">
      <span class="text-sm text-overflow">组件组合规范</span><span class="font-size-12 text-muted-foreground">1h</span>
    </button>
  </div>
</aside>
```

## tpl_chat_thread_header

```html
<header class="tpl-chat-thread-header flex items-center justify-between p-3">
  <div class="flex items-center gap-2">
    <span class="font-medium">设计聊天页</span>
    <span class="font-size-12 text-muted-foreground">4 条消息</span>
  </div>
  <div class="flex items-center gap-2">
    <button class="vg-btn btn-size-sm" type="button">Fable 5.1 <i class="vg-icon icon-down"></i></button>
    <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="对话设置">
      <i class="vg-icon icon-setting-horizontal"></i>
    </button>
    <button class="vg-btn btn-icons btn-size-sm" type="button" aria-label="更多">
      <i class="vg-icon icon-dots"></i>
    </button>
  </div>
</header>
```

## tpl_chat_welcome

```html
<div class="tpl-chat-welcome flex flex-col items-center justify-center gap-2 p-4 text-center">
  <i class="vg-icon icon-tip font-size-24"></i>
  <p class="font-medium">开始新的对话</p>
  <p class="text-sm text-muted-foreground">随便问点什么，或从下面的建议开始。</p>
  <div class="flex flex-wrap gap-2 justify-center">
    <button class="vg-btn btn-size-sm" type="button">帮我设计一个聊天页</button>
    <button class="vg-btn btn-size-sm" type="button">列出可用组件</button>
  </div>
</div>
```

| 字段 | 说明 |
| --- | --- |
| `icon` | 欢迎图标，默认 `icon-tip` |
| `title` / `description` | 标题与说明 |
| `suggestions` | 快捷建议，渲染为 `tpl_chat_suggestions` |
