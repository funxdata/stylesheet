import { workspace_tpl } from "@funxdata/template/uitpl";
import type { DeveloperDemo } from "./types.ts";

export const workspaceDemo: DeveloperDemo = {
  id: "workspace",
  title: "Workspace · 工作区",
  description: "项目页头、标签页、面包屑、设计文件卡片",
  template: workspace_tpl,
  data: {
    title: "品牌升级",
    subtitle: "template 工作区样式测试",
    project: { uuid: "p1", name: "品牌升级", description: "2026 年度品牌项目" },
    actions: [
      { key: "new-file", title: "新建设计", icon: "icon-plus", variant: "brand" },
    ],
    tabs: [
      { key: "list", title: "文件", active: true },
      { key: "setting", title: "设置" },
    ],
    activeTab: "list",
    breadcrumbs: [{ title: "项目", href: "#project" }, { title: "品牌升级" }],
    files: [
      { id: 1, name: "主视觉", updated_at_display: "2026-12-06" },
      { id: 2, name: "海报延展", updated_at_display: "2026-12-05" },
      { id: 3, name: "社交媒体素材", updated_at_display: "2026-12-04" },
    ],
  },
};
