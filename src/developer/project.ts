import { project_tpl } from "@funxdata/template/uitpl";
import type { DeveloperDemo } from "./types.ts";

export const projectDemo: DeveloperDemo = {
  id: "project",
  title: "Project · 项目列表",
  description: "页头、搜索、筛选、项目卡片网格、新建卡",
  template: project_tpl,
  data: {
    title: "项目",
    subtitle: "template 项目列表样式测试",
    search: { placeholder: "搜索项目" },
    actions: [
      { key: "new", title: "新建项目", icon: "icon-plus", variant: "brand" },
    ],
    filters: [
      { key: "all", title: "全部" },
      { key: "archived", title: "已归档" },
    ],
    addCard: { key: "add", title: "新建项目", icon: "icon-plus" },
    items: [
      { uuid: "p1", name: "品牌升级", updated_at: "2026-12-06" },
      { uuid: "p2", name: "官网改版", updated_at: "2026-12-05" },
      { uuid: "p3", name: "产品发布会", updated_at: "2026-12-03" },
    ],
  },
};
