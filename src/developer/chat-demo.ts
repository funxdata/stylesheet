import { chattpl } from "@funxdata/template/uitpl";
import type { DeveloperDemo } from "./types.ts";

export const chatDemo: DeveloperDemo = {
  id: "chat",
  title: "Chat · 对话应用",
  description: "侧栏、会话区、输入区",
  template: chattpl,
  data: {
    name: "示例对话",
  },
};
