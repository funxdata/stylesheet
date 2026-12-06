import { app_tpl } from "@funxdata/template/uitpl";
import { materialDemo } from "./material.ts";
import type { DeveloperDemo } from "./types.ts";

export const appDemo: DeveloperDemo = {
  id: "app",
  title: "App · 应用壳",
  description: "左侧导航 + 右侧页面（组合 material）",
  template: app_tpl,
  data: {
    aside: {
      brand: "Piksel",
      home: "#home",
      items: [
        { href: "#material", icon: "icon-home", title: "素材", active: true },
        { href: "#project", icon: "icon-folder", title: "项目" },
        { href: "#setting", icon: "icon-setting", title: "设置" },
      ],
      user: { name: "Funxdata", href: "#profile" },
    },
    page: "material",
    pageData: materialDemo.data,
  },
};
