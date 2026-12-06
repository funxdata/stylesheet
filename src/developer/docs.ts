import { docs_tpl } from "@funxdata/template/uitpl";
import type { DeveloperDemo } from "./types.ts";

export const docsDemo: DeveloperDemo = {
  id: "docs",
  title: "Docs · 模板文档",
  description: "页头、说明区块、设置列表样式的文档条目",
  template: docs_tpl,
  data: {
    title: "模板文档",
    subtitle: "template 文档页面样式测试",
    sections: [
      {
        key: "pages",
        title: "页面模板",
        items: [
          {
            name: "app_tpl",
            desc: "应用壳：左侧栏 + 右侧页面",
            path: "template/app",
          },
          {
            name: "material_tpl",
            desc: "素材管理页",
            path: "template/material",
          },
        ],
      },
      {
        key: "components",
        title: "组件模板",
        items: [
          {
            name: "tpl_page_header",
            desc: "页头与操作按钮",
            path: "comps/page",
          },
        ],
      },
    ],
  },
};
