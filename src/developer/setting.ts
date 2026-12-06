import { setting_tpl } from "@funxdata/template/uitpl";
import type { DeveloperDemo } from "./types.ts";

export const settingDemo: DeveloperDemo = {
  id: "setting",
  title: "Setting · 设置",
  description: "页头、标签页、设置项列表、分组",
  template: setting_tpl,
  data: {
    title: "设置",
    subtitle: "template 设置页面样式测试",
    tabs: [
      { key: "base", title: "基础", active: true },
      { key: "software", title: "设计软件" },
    ],
    activeTab: "base",
    items: [
      { key: "theme", title: "主题", value: "深色", description: "切换界面主题" },
      { key: "language", title: "语言", value: "简体中文" },
      { key: "cache", title: "清理缓存", description: "清理本地缓存文件" },
    ],
    groups: [
      {
        key: "software",
        title: "设计软件",
        extra: "用于检测和打开设计文件",
        items: [
          { key: "photoshop", title: "Photoshop", value: "已安装" },
          { key: "illustrator", title: "Illustrator", value: "未检测到" },
        ],
      },
    ],
  },
};
