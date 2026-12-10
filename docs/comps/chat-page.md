# Chat 页面（chattpl）

聊天页整页模板，由线程列表、消息流、输入区组合而成。对应
`@funxdata/template` 的 `chattpl` 与 `ChatPageData`。

## 组成

| 模板 | 说明 | 文档 |
| --- | --- | --- |
| `tpl_chat_thread` | 整页骨架：列表 + 消息 + 输入区 | [Chat 会话](./chat-thread.md) |
| `tpl_chat_message` | 单条消息与消息片段 | [Chat 消息](./chat-message.md) |
| `tpl_chat_action_bar` / `tpl_chat_reasoning` / `tpl_chat_tool_call` | 操作、推理、工具、来源、错误 | [消息扩展](./chat-message-extra.md) |
| `tpl_chat_composer` / `tpl_chat_model_selector` / `tpl_chat_suggestions` | 输入区与模型选择 | [输入区](./chat-composer.md) |

## 数据结构

```ts
import type { ChatPageData } from "@funxdata/template/uitpl";

const data: ChatPageData = {
  threads: [
    { id: "t1", title: "设计聊天页", time: "2m", active: true },
    { id: "t2", title: "组件组合规范", time: "1h" },
  ],
  header: {
    title: "设计聊天页",
    subtitle: "4 条消息",
    model: { name: "Fable 5.1", meta: "128k" },
  },
  messages: [
    { role: "user", content: "帮我组合一个聊天页。" },
    { role: "assistant", content: "用 chattpl 打底，再补线程与消息。" },
  ],
  composer: {
    placeholder: "输入消息…",
    model: { name: "Fable 5.1" },
  },
};
```

## 页面状态

主题模块提供了拆分好的整页示例，可直接切换查看：

| 状态 | 入口 | 说明 |
| --- | --- | --- |
| 默认空状态 | `/themes/chat-empty` | 欢迎页 + 快捷建议 + 空输入框 |
| 对话内容 | `/themes/chat-conversation` | 用户提问、助手回复、操作栏 |
| 输入区附件 | `/themes/chat-attachments` | 消息与输入框中带文件 |
| 生成中 | `/themes/chat-streaming` | 输入框切换为停止按钮 |
| 推理与工具 | `/themes/chat-rich` | 推理、工具调用、引用来源 |
| 模型与建议 | `/themes/chat-models` | 模型选择器与快捷入口 |

## 使用建议

- 整页外层需要明确高度，`tpl_chat_thread` 依赖 `height: 100%` 撑满容器。
- `showThreadList: false` 可隐藏左侧会话列表，用于嵌入式聊天。
- 没有消息时自动渲染 `tpl_chat_welcome`，有消息时按顺序渲染 `tpl_chat_message`。
- 消息、线程、输入区都只输出 class，交互由业务绑定 `data-chat-action`。
