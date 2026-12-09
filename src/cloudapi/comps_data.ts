/**
 * 组件（comps）文档导航数据，对应 docs/comps/*.md。
 * 只放由元素组合而成的组件：展示、媒体、导航、反馈、页面骨架。
 */
export const data_comps_json = [
  { name: "home", title: "组件总览", rout: "/comps/home", haschild: false },
  {
    name: "展示",
    haschild: true,
    item: [
      { name: "cards", title: "Cards 卡片", rout: "/comps/cards", haschild: false },
      { name: "avatar", title: "Avatar 头像", rout: "/comps/avatar", haschild: false },
      { name: "tabs", title: "Tabs 选项卡", rout: "/comps/tabs", haschild: false },
      { name: "tables", title: "Tables 表格", rout: "/comps/tables", haschild: false },
      { name: "accordion", title: "Accordion 折叠面板", rout: "/comps/accordion", haschild: false },
      { name: "module", title: "Module 模块", rout: "/comps/module", haschild: false },
    ],
  },
  {
    name: "媒体与文件",
    haschild: true,
    item: [
      { name: "swiper", title: "Swiper 轮播", rout: "/comps/swiper", haschild: false },
      { name: "video", title: "Video 视频", rout: "/comps/video", haschild: false },
      { name: "model3d", title: "Model3D 3D 模型", rout: "/comps/model3d", haschild: false },
      { name: "upload", title: "Upload 上传", rout: "/comps/upload", haschild: false },
      { name: "open-folder", title: "OpenFolder 打开文件夹", rout: "/comps/open-folder", haschild: false },
    ],
  },
  {
    name: "导航",
    haschild: true,
    item: [
      {
        name: "breadcrumbs",
        title: "Breadcrumbs 面包屑",
        rout: "/comps/breadcrumbs",
        haschild: false,
      },
      {
        name: "paginations",
        title: "Paginations 分页器",
        rout: "/comps/paginations",
        haschild: false,
      },
      { name: "nav", title: "Nav 导航条", rout: "/comps/nav", haschild: false },
      { name: "menus", title: "Menus 菜单", rout: "/comps/menus", haschild: false },
      { name: "dropdown", title: "Dropdown 下拉菜单", rout: "/comps/dropdown", haschild: false },
    ],
  },
  {
    name: "反馈与选择",
    haschild: true,
    item: [
      { name: "message", title: "Message 信息提示", rout: "/comps/message", haschild: false },
      { name: "dialog", title: "Dialog 对话框", rout: "/comps/dialog", haschild: false },
      { name: "drawer", title: "Drawer 抽屉", rout: "/comps/drawer", haschild: false },
      { name: "tooltip", title: "Tooltip 文字提示", rout: "/comps/tooltip", haschild: false },
      { name: "loading", title: "Loading 加载", rout: "/comps/loading", haschild: false },
      { name: "progress", title: "Progress 进度条", rout: "/comps/progress", haschild: false },
      {
        name: "autocomplete",
        title: "Autocomplete 自动完成",
        rout: "/comps/autocomplete",
        haschild: false,
      },
      { name: "pickers", title: "Pickers 选择器", rout: "/comps/pickers", haschild: false },
    ],
  },
  {
    name: "页面骨架",
    haschild: true,
    item: [
      { name: "header", title: "Header 页头", rout: "/comps/header", haschild: false },
      { name: "aside", title: "Aside 侧边栏", rout: "/comps/aside", haschild: false },
      { name: "main", title: "Main 主内容", rout: "/comps/main", haschild: false },
      { name: "footer", title: "Footer 页脚", rout: "/comps/footer", haschild: false },
      { name: "frame-manager", title: "FrameManager 管理框架", rout: "/comps/frame-manager", haschild: false },
    ],
  },
  {
    name: "Chat 对话",
    haschild: true,
    item: [
      { name: "chat-page", title: "Chat 页面", rout: "/comps/chat-page", haschild: false },
      { name: "chat-thread", title: "Chat 会话", rout: "/comps/chat-thread", haschild: false },
      { name: "chat-message", title: "Chat 消息", rout: "/comps/chat-message", haschild: false },
      {
        name: "chat-message-extra",
        title: "Chat 消息扩展",
        rout: "/comps/chat-message-extra",
        haschild: false,
      },
      { name: "chat-composer", title: "Chat 输入区", rout: "/comps/chat-composer", haschild: false },
    ],
  },
];
