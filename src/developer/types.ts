export interface DeveloperDemo {
  id: string;
  title: string;
  description?: string;
  template: string;
  data: Record<string, unknown>;
}

export interface DeveloperModule {
  id: string;
  title: string;
  description?: string;
  css: string;
  /** 使用 @funxdata/template 的模板名渲染示例（优先于 html） */
  template?: string;
  data?: Record<string, unknown>;
  /** 手写示例（存量，逐步迁移到 template） */
  html?: string;
}
