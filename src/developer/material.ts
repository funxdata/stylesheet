import { material_tpl } from "@funxdata/template/uitpl";
import type { DeveloperDemo } from "./types.ts";

export const materialDemo: DeveloperDemo = {
  id: "material",
  title: "Material · 素材管理",
  description: "页头、工具条、类型标签、素材卡片网格",
  template: material_tpl,
  data: {
    title: "素材管理",
    subtitle: "template 素材页面样式测试",
    actions: [
      { key: "upload", title: "上传素材", icon: "icon-plus", variant: "brand" },
    ],
    search: { placeholder: "搜索素材名称" },
    pagination: { total: 3, amount: 12, num: 1 },
    tabs: [
      { key: "all", title: "全部", active: true },
      { key: "image", title: "图片" },
      { key: "video", title: "视频" },
      { key: "doc", title: "文档" },
    ],
    items: [
      {
        id: 1,
        name: "品牌主视觉",
        updated_at: "2026-12-06",
        actions: [{ key: "more", title: "更多", icon: "icon-dots" }],
      },
      {
        id: 2,
        name: "产品宣传视频",
        updated_at: "2026-12-05",
        actions: [{ key: "more", title: "更多", icon: "icon-dots" }],
      },
      {
        id: 3,
        name: "设计规范文档",
        updated_at: "2026-12-04",
        actions: [{ key: "more", title: "更多", icon: "icon-dots" }],
      },
    ],
  },
};
