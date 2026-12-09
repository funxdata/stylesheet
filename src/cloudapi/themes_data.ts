/**
 * 主题（themes）文档导航数据，对应 docs/themes/*.md。
 * 模板结构（doc / header / aside / manage）与 light、dark 主题说明。
 */
export const data_themes_json = [
  {
    name: "模板结构",
    haschild: true,
    item: [
      { name: "doc", title: "Doc 文档框架", rout: "/themes/doc", haschild: false },
      {
        name: "headerDoc",
        title: "HeaderDoc 页头",
        rout: "/themes/headerDoc",
        haschild: false,
      },
      {
        name: "asideDoc",
        title: "AsideDoc 菜单",
        rout: "/themes/asideDoc",
        haschild: false,
      },
      {
        name: "asideManage",
        title: "AsideManage 菜单",
        rout: "/themes/asideManage",
        haschild: false,
      },
    ],
  },
  {
    name: "主题",
    haschild: true,
    item: [
      { name: "home", title: "主题说明", rout: "/themes/home", haschild: false },
      { name: "markdown", title: "Markdown 渲染", rout: "/themes/markdown", haschild: false },
    ],
  },
  {
    name: "页面模板",
    haschild: true,
    item: [
      { name: "templates", title: "Templates 模板总览", rout: "/themes/templates", haschild: false },
    ],
  },
  {
    name: "组合预览",
    haschild: true,
    item: [
      { name: "preview", title: "整页预览", rout: "/themes/preview", haschild: false },
    ],
  },
  {
    name: "Chat 页面",
    haschild: true,
    item: [
      { name: "chat-empty", title: "默认空状态", rout: "/themes/chat-empty", haschild: false },
      {
        name: "chat-conversation",
        title: "对话内容",
        rout: "/themes/chat-conversation",
        haschild: false,
      },
      {
        name: "chat-attachments",
        title: "输入区附件",
        rout: "/themes/chat-attachments",
        haschild: false,
      },
      { name: "chat-streaming", title: "生成中", rout: "/themes/chat-streaming", haschild: false },
      { name: "chat-rich", title: "推理与工具", rout: "/themes/chat-rich", haschild: false },
      { name: "chat-models", title: "模型与建议", rout: "/themes/chat-models", haschild: false },
    ],
  },
];
