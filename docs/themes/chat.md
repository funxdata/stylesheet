# Chat 页面（chat）

本页整理 Chat 整页模板的结构、类名、数据与样式落点。Chat 页面由
`@funxdata/template` 的 `chattpl` / `tpl_chat_*` 输出 `tpl-chat-*` 与 `tpl-thread-*`
语义类，样式集中在 `styles/components/chat.scss`，随 `funxchat.css` 发布。

它**不套** `tpl-app` 应用壳，是独立整页布局；引入时同时需要 `funxui.css`（按钮、输入框、图标等基础原子类）与 `funxchat.css`（chat 专属布局与主题）。

- 源码：`styles/components/chat.scss`
- 产物：`assets/funxchat.css`
- 依赖：`funxui.css`（`vg-btn`、`vg-input`、`vg-icon`、`vg-dropdowns` 等）
- 预览：`/themes/chat-empty` 等 6 个场景，见下文第 6 节

---

## 1. 模板清单

| 模板 | 输出类名 | 说明 |
| --- | --- | --- |
| `chattpl` | — | 入口，直接 `include("tpl_chat_thread", it)` |
| `tpl_chat_thread` | `tpl-chat-thread` | 整页骨架：会话列表 + 线程区 |
| `tpl_chat_thread_list` | `tpl-chat-thread-list` | 左侧会话列表（新建、搜索、会话项） |
| `tpl_chat_thread_list_item` | `tpl-chat-thread-item` | 单条会话，`is-active` 为当前会话 |
| `tpl_chat_thread_header` | `tpl-chat-thread-header` | 线程头（标题、副标题、模型、设置、更多） |
| `tpl_chat_welcome` | `tpl-chat-welcome` | 空会话欢迎区（图标、标题、描述、建议） |
| `tpl_chat_message` | `tpl-chat-message`、`tpl-chat-bubble` | 单条消息（头像、角色、气泡、操作栏、分支） |
| `tpl_chat_message_part` | — | 消息片段：`code` / `image` / `file` / `tool` / `reasoning` / `sources` |
| `tpl_chat_action_bar` | `tpl-chat-action-bar` | 助手消息操作栏（复制、重新生成、赞踩、更多） |
| `tpl_chat_branch_picker` | `tpl-chat-branch-picker` | 多分支回答切换 |
| `tpl_chat_attachment` | `tpl-chat-attachment` | 附件卡片（输入区、消息内、编辑区共用） |
| `tpl_chat_reasoning` | `tpl-chat-reasoning` | 推理过程折叠块（`details`） |
| `tpl_chat_tool_call` | `tpl-chat-tool-call` | 工具调用卡片，`data-status` 为 `running` / `success` / `error` |
| `tpl_chat_sources` | `tpl-chat-sources` | 引用来源列表 |
| `tpl_chat_error` | `tpl-chat-error` | 生成失败提示 + 重试 |
| `tpl_chat_loading` | `tpl-chat-loading` | 生成中指示 |
| `tpl_chat_edit_composer` | `tpl-chat-edit-composer` | 编辑已发送消息 |
| `tpl_chat_composer` | `tpl-chat-composer` | 输入区（附件、输入框、工具按钮、发送/停止） |
| `tpl_chat_model_selector` | `vg-dropdowns-modules` 系列 | 模型选择下拉 |
| `tpl_chat_suggestions` | `tpl-chat-suggestions` | 快捷建议按钮组 |

补充说明：

- 消息内容代码块使用 `.tpl-chat-code`（`pre` + `code`），图片使用 `.tpl-chat-image`；
- `tpl_chat_reasoning` / `tpl_chat_tool_call` / `tpl_chat_sources` / `tpl_chat_error` /
  `tpl_chat_attachment` 同时参与消息气泡与输入区附件，样式共用；
- `tpl_chat_model_selector` 复用 `dropdown.scss` 的下拉面板体系。

---

## 2. 整页结构

```text
tpl-chat-thread（flex，占满容器宽高）
├─ aside.tpl-chat-thread-list（固定宽度 15rem）
│  ├─ 头部：对话 / 新建会话按钮
│  ├─ input.vg-input.input-size-sm（搜索会话，data-chat-search）
│  └─ 会话列表容器（data-chat-thread-items）
│     └─ button.tpl-chat-thread-item（data-thread-id，is-active）
└─ section（flex column，flex-1）
   ├─ header.tpl-chat-thread-header（p-3，底部分隔线）
   │  ├─ 标题（data-chat-thread-title）+ 副标题
   │  └─ 模型选择 + 对话设置 + 更多 按钮
   ├─ 消息滚动区（flex-1 / overflow-y / gap-2 / p-3，data-chat-messages）
   │  ├─ tpl-chat-welcome（无消息时）
   │  └─ tpl-chat-message（有消息时）
   │     ├─ 头像 + 角色 + 时间
   │     ├─ tpl-chat-bubble（data-chat-bubble）
   │     │  ├─ tpl-chat-message_part（文本 / 代码 / 图片 / 工具 / 推理 / 来源）
   │     │  └─ tpl-chat-attachment
   │     ├─ tpl-chat-action-bar（助手消息）或编辑/复制按钮（用户消息）
   │     └─ tpl-chat-branch-picker（存在分支时）
   └─ tpl-chat-composer（底部固定输入区）
      └─ 圆角输入容器（flex column / gap-2 / p-3）
         ├─ 附件列表（可选）
         ├─ textarea.vg-textarea-value（data-chat-input）
         └─ 操作行：附件 + 模型 + 语音 ／ 发送或停止
```

### 2.1 类名与职责

| 类名 | 职责 | 关键样式 |
| --- | --- | --- |
| `tpl-chat-thread` | 整页 flex 容器，`overflow: hidden`、圆角 | 占满宽高、白底、`0.75rem` 圆角 + 1px `--border-color-100`（预览画布内为直角） |
| `tpl-chat-thread-list` | 左侧会话列表，固定 `flex: 0 0 15rem` | 与 `tpl-app-aside` 一致：白底 + 右侧 1px 分隔线 |
| `tpl-chat-thread-item` | 会话项按钮，`is-active` 高亮 | 圆角 8px、hover 浅灰底；active 品牌浅底 + 品牌色文字（与 `tpl-aside-item` 一致） |
| `tpl-chat-thread-header` | 线程头，固定高度 | 底部分隔线，标题 + 副标题层级；模型下拉与图标按钮沿用 `vg-btn.btn-size-sm` |
| `tpl-chat-message` | 单条消息，`data-role="user" / "assistant"` | 用户右对齐、助手左对齐 |
| `tpl-chat-bubble` | 消息气泡 | 用户浅灰底、助手透明无边框（内容直接排在画布上） |
| `tpl-chat-action-bar` | 消息操作栏 | 低存在感图标按钮，hover 才强调；按钮沿用 `vg-btn.btn-icons.btn-size-sm` |
| `tpl-chat-welcome` | 欢迎区，居中 | 品牌浅底图标 + 标题 + 描述 + 建议按钮组 |
| `tpl-chat-suggestions` | 建议按钮组 | 使用 `vg-btn.btn-size-sm` 原生样式，不再做胶囊覆盖 |
| `tpl-chat-composer` | 底部输入区外层 | 内层容器与 `tpl-card` 同规格：白底 + 1px `--border-color-100` + 0.625rem 圆角，`focus-within` 品牌色边线 |
| `tpl-chat-attachment` | 附件卡片 | 与 `tpl-card` 同规格圆角卡片，图标 + 文件名 + 大小 + 移除按钮 |
| `tpl-chat-reasoning` / `tpl-chat-tool-call` / `tpl-chat-sources` / `tpl-chat-error` / `tpl-chat-edit-composer` | 消息扩展卡片 | 统一圆角容器（0.625rem）+ 1px `--border-color-100` + 语义状态色（`--theme-warn` / `--theme-error`） |
| `tpl-thread-*`（`tpl-thread`、`tpl-thread-message`、`tpl-thread-bubble`、`tpl-thread-composer`） | 另一套轻量会话布局模板 | 固定头 + 滚动消息区 + 底部输入区，供 `tpl_thread` 使用 |

> 两套会话布局并存：`tpl-chat-*` 是完整的 Chat 页面模板（对话列表 + 消息部件 + 输入区），
> `tpl-thread-*` 是更精简的会话布局；二者都在 `funxchat.css` 中，按业务需要选用其一。

---

## 3. 数据模型（`ChatPageData`）

| 字段 | 说明 |
| --- | --- |
| `showThreadList` | 为 `false` 时隐藏左侧会话列表（嵌入式聊天） |
| `threads[]` | 会话列表项：`id`、`title`、`time`、`active` |
| `header` | 线程头：`title`、`subtitle`、`model`（可带 `options[]`） |
| `messages[]` | 消息数组：`role`（`user` / `assistant` / `system`）、`content`、`parts[]`、`attachments[]`、`branches`、`createdAt` 等 |
| `welcome` | 空会话欢迎区：`title`、`description`、`icon`、`suggestions[]` |
| `composer` | 输入区：`placeholder`、`value`、`streaming`、`attachments[]`、`model`、`rows`、`maxlength`、`maxHeight`、`enterSend` |

场景预览数据（`src/rout/chat_preview.ts`）展示了六个典型状态：空状态、对话内容、
输入区附件、生成中、推理与工具、模型与建议。

---

## 4. 交互契约（`data-*` 属性）

模板只输出结构与类名，行为由业务监听对应属性：

| 属性 | 位置 | 说明 |
| --- | --- | --- |
| `data-chat-action` | 各处按钮 | 动作标识：`new-thread`、`thread-settings`、`thread-more`、`attach`、`voice`、`send`、`stop`、`retry`、`edit`、`copy`、`regenerate`、`like`、`dislike`、`more`、`suggestion`、`save-edit`、`cancel-edit`、`branch-prev`、`branch-next`、`toggle-tool`、`remove-attachment` |
| `data-chat-search` | 会话搜索输入框 | 会话过滤 |
| `data-chat-thread-items` | 会话列表容器 | 动态刷新列表 |
| `data-thread-id` | 会话项 | 当前会话 id |
| `data-chat-thread-title` | 线程头标题 | 切换会话时更新 |
| `data-chat-messages` | 消息滚动容器 | `aria-live="polite"`，流式追加时滚动到底部 |
| `data-chat-message-id` / `data-role` | 消息根节点 | 消息定位与样式区分 |
| `data-chat-bubble` | 气泡 | 气泡内容更新 |
| `data-chat-composer` / `data-chat-input` | 输入区 / 文本域 | 输入、发送、自动增高；`data-chat-enter` 控制 Enter 发送或换行 |
| `data-chat-attachments` / `data-attachment` | 附件容器 / 卡片 | 附件增删 |
| `data-chat-edit-composer` / `data-chat-edit-input` | 消息编辑区 | 编辑已发送消息 |
| `data-chat-sources` / `data-tool-call` | 来源 / 工具卡片 | 工具调用 `data-status=running/success/error`、`data-tool-body` 折叠 |
| `data-chat-suggestion` | 建议按钮 | 点击后填入输入框 |
| `aria-label` / `aria-expanded` / `aria-pressed` / `aria-current` | 各交互控件 | 无障碍状态同步 |

---

## 5. 样式要点与主题

- **主题变量**：所有颜色使用 `--color-*` / `--bg-*` / `--border-color-*` / `--theme-*`，
  明暗主题共用同一套规则；不使用写死的黑白颜色（品牌色浅底用
  `color-mix(in srgb, var(--theme-brand) 10%, transparent)`）。
- **布局**：外层 `tpl-chat-thread` 高度依赖业务容器（`height: 100%`），
  消息区是唯一滚动区，列表和输入区固定。
- **与页面模板统一**：Chat 页面复用了页面模板的侧栏、卡片、输入与按钮语言：
  - 侧栏：`tpl-chat-thread-list` 与 `tpl-app-aside` 同为 15rem、白底 + 右侧分隔线；
    会话项与 `tpl-aside-item` 同样使用 0.5rem 圆角、hover 浅灰底、active 品牌浅底 + 品牌色文字；
  - 卡片：附件、推理、工具调用、来源、错误、编辑区与 `tpl-card` 同规格
    （白底、1px `--border-color-100`、0.625rem 圆角）；
  - 输入区：composer 容器与 `tpl-card` 同规格，`focus-within` 只把边线换成品牌色；
    列表搜索框直接走 `.vg-input` 体系（浅灰底无边框、focus 品牌色边线），与 `tpl-input` 一致；
  - 按钮：会话头模型下拉、消息操作栏、附件 / 语音 / 发送、建议按钮全部沿用
    `vg-btn` + `btn-size-sm` / `btn-icons btn-size-sm` 原生样式，不再单独写胶囊或圆形覆盖；
  - 预览画布：与页面模板预览一致（铺满、直角、1px 细边），不再居中使用独立卡片宽度。
- **低存在感操作栏**：消息操作栏默认 `opacity: 0.8`，hover / focus-within 恢复完全不透明，
  按钮本身仍是统一的透明图标按钮（hover 浅灰底）。
- **自适应**：线程区使用 `flex-1` 占满剩余宽度，消息区是唯一滚动区；窄屏（≤768px）下
  列表收窄到 12rem，线程头与输入区左右 padding 收为 1rem（与 `tpl-app-main` 一致），
  三栏壳的右侧栏（`tpl-shell-panel`）隐藏。
- **兼容层**：`styles/themes/chat-legacy.scss` 保留了聊天场景使用的 Tailwind 风格
  工具类与 `aui-*` 类，供旧版聊天页面过渡使用，新增页面优先使用 `tpl-chat-*` 语义类。

---

## 6. 场景预览

| 状态 | 入口 | 覆盖内容 |
| --- | --- | --- |
| 默认空状态 | `/themes/chat-empty` | 会话列表 + 欢迎页 + 快捷建议 + 空输入框 |
| 对话内容 | `/themes/chat-conversation` | 用户提问、助手回复、消息操作栏 |
| 输入区附件 | `/themes/chat-attachments` | 输入区内附件卡片与消息附件 |
| 生成中 | `/themes/chat-streaming` | 输入框切换为停止按钮、加载态 |
| 推理与工具 | `/themes/chat-rich` | 推理折叠块、工具调用、引用来源与分支切换 |
| 模型与建议 | `/themes/chat-models` | 模型选择下拉与建议按钮 |

预览页顶部工具栏可切换场景与浅色 / 深色主题，场景切换使用自定义下拉
（`.vg-dropdowns-modules`），不依赖原生 `<select>`；画布与页面模板预览一致，
铺满预览区域并使用直角细边。

各子组件的字段说明与 HTML 示例另见组件文档：

- [Chat 页面（chattpl）](/comps/chat-page)
- [Chat 会话（thread）](/comps/chat-thread)
- [Chat 消息](/comps/chat-message)
- [Chat 消息扩展](/comps/chat-message-extra)
- [Chat 输入区（composer）](/comps/chat-composer)

---

## 7. 使用与扩展建议

1. 整页外层务必给出明确高度（如 `height: 100%` 或固定高度），否则滚动区无法生效；
2. 只需要单线程会话时，可传 `showThreadList: false`，或直接使用 `tpl_thread`；
3. 自定义消息渲染优先通过 `parts` 组合（文本 / 代码 / 图片 / 工具 / 推理 / 来源），
   不要在业务里重写气泡结构；
4. 流式生成时切换 `composer.streaming`，主按钮自动变为「停止」；
5. 新增 chat 类名时，先在 `styles/components/chat.scss` 中确认已有变量与间距，
   跟随现有 token（`--bg-gray-*`、`--theme-*`、`--border-color-*`），不要写死颜色；
6. 预览页数据、场景与样式同步维护在 `src/rout/chat_preview.ts`。

相关文档：

- 模板结构总览：[模板结构（structure）](/themes/structure)
- 页面模板结构：[页面模板（templates）](/themes/templates)
- 主题机制：[主题说明](/themes/home)
