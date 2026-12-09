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
];
