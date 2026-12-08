/**
 * 指南（guide）文档导航数据，对应 docs/guide/*.md。
 * 组件库之外的使用说明：总览、介绍、安装使用、CDN 发布。
 */
export const data_guide_json = [
  {
    name: "入门",
    haschild: true,
    item: [
      { name: "home", title: "Home 首页", rout: "/guide/home", haschild: false },
      { name: "overview", title: "Overview 总览", rout: "/guide/overview", haschild: false },
      { name: "intro", title: "Intro 介绍", rout: "/guide/intro", haschild: false },
      { name: "usage", title: "Usage 安装与使用", rout: "/guide/usage", haschild: false },
    ],
  },
  {
    name: "发布",
    haschild: true,
    item: [
      { name: "cdn", title: "CDN 使用与发布", rout: "/guide/cdn", haschild: false },
    ],
  },
];
