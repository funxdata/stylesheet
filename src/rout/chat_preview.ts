import type { Tpl } from "@funxdata/pages/tplstype";
import type { ChatPageData } from "@funxdata/template/uitpl";
import { chattpl } from "@funxdata/template/uitpl";
import {
  tpl_chat_action_bar,
  tpl_chat_attachment,
  tpl_chat_branch_picker,
  tpl_chat_composer,
  tpl_chat_edit_composer,
  tpl_chat_error,
  tpl_chat_loading,
  tpl_chat_message,
  tpl_chat_message_part,
  tpl_chat_model_selector,
  tpl_chat_reasoning,
  tpl_chat_sources,
  tpl_chat_suggestions,
  tpl_chat_thread,
  tpl_chat_thread_header,
  tpl_chat_thread_list,
  tpl_chat_thread_list_item,
  tpl_chat_tool_call,
  tpl_chat_welcome,
} from "@funxdata/template/uicomps";
import {
  bindStaticLinks,
  bindThemeSwitch,
  themeModeButtons,
} from "./theme_preview.ts";

/**
 * Chat 页面预览：套用 `chattpl` 整页模板，拆分空状态、对话、附件、
 * 生成中、推理工具与模型选择等场景。
 */

const CHAT_TEMPLATES: Record<string, string> = {
  chattpl,
  tpl_chat_thread,
  tpl_chat_thread_header,
  tpl_chat_thread_list,
  tpl_chat_thread_list_item,
  tpl_chat_welcome,
  tpl_chat_message,
  tpl_chat_message_part,
  tpl_chat_action_bar,
  tpl_chat_branch_picker,
  tpl_chat_attachment,
  tpl_chat_reasoning,
  tpl_chat_tool_call,
  tpl_chat_sources,
  tpl_chat_error,
  tpl_chat_loading,
  tpl_chat_edit_composer,
  tpl_chat_composer,
  tpl_chat_model_selector,
  tpl_chat_suggestions,
};

let registered = false;

const getTpl = (): Tpl | undefined =>
  (globalThis as Record<string, unknown>)["TplToHtml"] as Tpl | undefined;

const registerChatTemplates = (tpl: Tpl): void => {
  if (registered) return;
  const compile = tpl.compile;
  if (!compile) throw new Error("Tpl.compile is not available");

  for (const [name, source] of Object.entries(CHAT_TEMPLATES)) {
    const compiled = compile.call(tpl, source);
    tpl.loadTemplate(name, compiled);
    tpl.loadTemplate(name, compiled, { async: true });
  }
  registered = true;
};

const MODEL = {
  name: "Fable 5.1",
  meta: "128k",
  options: [
    { id: "fable-5.1", name: "Fable 5.1", meta: "128k" },
    { id: "fable-5.0", name: "Fable 5.0", meta: "64k" },
    { id: "fable-lite", name: "Fable Lite", meta: "32k" },
  ],
};

const THREADS = [
  { id: "t1", title: "设计聊天页", time: "2m", active: true },
  { id: "t2", title: "组件组合规范", time: "1h" },
  { id: "t3", title: "图片预览交互", time: "昨天" },
];

const SUGGESTIONS = [
  { title: "帮我设计一个聊天页", icon: "icon-tip" },
  { title: "列出可用组件", icon: "icon-grid" },
  { title: "检查暗色模式", icon: "icon-sun" },
];

interface ChatScenario {
  key: string;
  title: string;
  description: string;
  data: ChatPageData;
}

const scenarios: ChatScenario[] = [
  {
    key: "chat-empty",
    title: "默认空状态",
    description: "会话列表 + 欢迎页 + 空输入框",
    data: {
      threads: THREADS,
      header: { title: "新对话", subtitle: "AI 助手已就绪", model: MODEL },
      messages: [],
      welcome: {
        title: "开始新的对话",
        description: "随便问点什么，或从下面的建议开始。",
        icon: "icon-tip",
        suggestions: SUGGESTIONS,
      },
      composer: { placeholder: "输入消息，回车发送…", model: MODEL },
    },
  },
  {
    key: "chat-conversation",
    title: "对话内容",
    description: "用户提问 + 助手回复 + 操作栏",
    data: {
      threads: THREADS,
      header: { title: "设计聊天页", subtitle: "4 条消息", model: MODEL },
      messages: [
        {
          role: "user",
          content: "帮我用 template 组合一个聊天页。",
          createdAt: "10:24",
        },
        {
          role: "assistant",
          content: "用 chattpl 打底，再把线程、消息、输入区按顺序拼进来即可。",
          createdAt: "10:25",
          branches: { index: 0, count: 2 },
        },
        {
          role: "user",
          content: "消息里可以放代码和引用吗？",
          createdAt: "10:26",
        },
        {
          role: "assistant",
          parts: [
            {
              type: "text",
              text:
                "可以，ChatMessagePart 支持文本、代码、图片、文件、工具调用、推理和来源。",
            },
            {
              type: "code",
              language: "ts",
              code: "type Part = { type: 'text'; text: string }",
            },
          ],
          createdAt: "10:27",
        },
      ],
      composer: { placeholder: "继续追问…", model: MODEL },
    },
  },
  {
    key: "chat-attachments",
    title: "输入区附件",
    description: "用户消息与输入框中包含文件",
    data: {
      threads: THREADS,
      header: { title: "资料整理", subtitle: "2 个附件", model: MODEL },
      messages: [
        {
          role: "user",
          content: "这两份资料帮我总结一下。",
          attachments: [
            {
              name: "品牌规范.pdf",
              size: "2.4 MB",
              kind: "document",
              pages: 18,
            },
            { name: "视觉稿.png", size: "860 KB", kind: "image" },
          ],
          createdAt: "09:40",
        },
        {
          role: "assistant",
          content: "已读取两份资料：品牌规范共 18 页，视觉稿包含 3 个方案。",
          createdAt: "09:41",
        },
      ],
      composer: {
        placeholder: "继续补充资料…",
        model: MODEL,
        attachments: [
          { name: "需求说明.docx", size: "120 KB", kind: "document" },
          { name: "截图.png", size: "240 KB", kind: "image" },
        ],
      },
    },
  },
  {
    key: "chat-streaming",
    title: "生成中",
    description: "输入框切换为停止按钮，消息追加中",
    data: {
      threads: THREADS,
      header: { title: "生成回复", subtitle: "正在输出", model: MODEL },
      messages: [
        {
          role: "user",
          content: "给我一个三步走的改版计划。",
          createdAt: "14:02",
        },
        {
          role: "assistant",
          content: "第一步先梳理现有信息架构，第二步统一组件契约，第三步……",
          createdAt: "14:03",
        },
      ],
      composer: {
        placeholder: "生成中，可随时停止…",
        model: MODEL,
        streaming: true,
      },
    },
  },
  {
    key: "chat-rich",
    title: "推理与工具",
    description: "推理过程、工具调用、代码、引用来源",
    data: {
      threads: THREADS,
      header: { title: "排障与引用", subtitle: "工具调用 2 次", model: MODEL },
      messages: [
        {
          role: "user",
          content: "为什么主题切换后按钮看不见？",
          createdAt: "11:10",
        },
        {
          role: "assistant",
          parts: [
            {
              type: "reasoning",
              reasoning: {
                title: "思考过程",
                duration: "3s",
                open: true,
                content:
                  "先检查按钮的文字色是否跟随主题变量反转，再看背景色是否有覆盖。",
              },
            },
            {
              type: "tool",
              tool: {
                name: "search_styles",
                status: "success",
                duration: "120ms",
                args: '{ "query": "btn-type-brand hover" }',
                result:
                  "找到 <code>styles/element/button.scss</code> 中的 hover 规则。",
              },
            },
            {
              type: "sources",
              sources: [
                {
                  title: "主题变量说明",
                  url: "#",
                  snippet: "暗色主题通过 html.dark 覆盖 --color-* 变量。",
                },
                {
                  title: "按钮样式",
                  url: "#",
                  snippet: "彩底按钮使用固定高对比文字。",
                },
              ],
            },
          ],
          branches: { index: 1, count: 3 },
          createdAt: "11:11",
        },
      ],
      composer: { placeholder: "继续追问…", model: MODEL },
    },
  },
  {
    key: "chat-models",
    title: "模型与建议",
    description: "模型选择器 + 快捷建议 + 空输入",
    data: {
      threads: THREADS,
      header: { title: "选择模型", subtitle: "对比不同模型能力", model: MODEL },
      messages: [],
      welcome: {
        title: "选择模型后开始",
        description: "不同模型适合不同任务，下面是一些常用入口。",
        icon: "icon-grid",
        suggestions: SUGGESTIONS,
      },
      composer: { placeholder: "输入消息…", model: MODEL },
    },
  },
];

const scenarioByKey = (key: string): ChatScenario =>
  scenarios.find((item) => item.key === key) ?? scenarios[0];

const shell = (scenario: ChatScenario): string => `
<div class="theme-preview theme-chat-preview">
  <div class="theme-preview-bar">
    <a class="theme-preview-back" href="/themes/home">← 主题文档</a>
    <strong class="theme-preview-title">Chat 页面预览</strong>
    <span class="theme-preview-desc">${scenario.description}</span>
    <select class="theme-chat-select" data-chat-scenario aria-label="切换聊天页面">
      ${
  scenarios.map((item) =>
    `<option value="${item.key}"${
      item.key === scenario.key ? " selected" : ""
    }>${item.title}</option>`
  ).join("")
}
    </select>
    ${themeModeButtons()}
  </div>
  <div class="theme-preview-stage">
    <div class="theme-chat-stage" id="theme-chat-stage">
      <span class="theme-preview-loading">正在组合聊天页…</span>
    </div>
  </div>
</div>`;

const bindScenarioSelect = (): void => {
  const select = document.querySelector<HTMLSelectElement>(
    "[data-chat-scenario]",
  );
  select?.addEventListener("change", () => {
    if (select.value) location.href = `/themes/${select.value}`;
  });
};

export const renderChatPreview = async (
  container: HTMLElement,
  scenarioKey: string,
): Promise<void> => {
  const scenario = scenarioByKey(scenarioKey);
  document.title = `${scenario.title} · Chat 预览`;
  container.innerHTML = shell(scenario);
  bindThemeSwitch();
  bindScenarioSelect();

  const stage = document.getElementById("theme-chat-stage");
  if (!stage) return;

  const TplToHtml = getTpl();
  if (!TplToHtml) {
    stage.innerHTML = `<p class="theme-preview-loading">模板渲染器未加载。</p>`;
    return;
  }

  try {
    registerChatTemplates(TplToHtml);
    stage.innerHTML = await TplToHtml.renderAsync("chattpl", scenario.data);
    bindStaticLinks(stage);
  } catch (error) {
    stage.innerHTML = `<p class="theme-preview-loading">聊天页渲染失败：${
      String(error)
    }</p>`;
  }
};
