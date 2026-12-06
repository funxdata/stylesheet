import type { DeveloperModule } from "./types.ts";

export const modules: DeveloperModule[] = [
  {
    id: "button",
    title: "Button · 按钮",
    description: "只加载 styles/element/button.scss（实时编译）",
    css: "styles/element/button.scss",
    html: `<div class="row pcol-16">
  <button class="vg-btn btn-type-brand btn-size-md">主要按钮</button>
  <button class="vg-btn btn-size-md">次要按钮</button>
  <button class="vg-btn btn-type-error btn-size-md">危险操作</button>
</div>`,
  },
  {
    id: "text",
    title: "Text · 文本与标题",
    description: "element/text.scss",
    css: "styles/element/text.scss",
    html: `<div class="pcol-40">
  <h1 class="h1">标题一</h1>
  <h2 class="h2">标题二</h2>
  <p class="text-left">这是一段正文文本，用于查看字号和行高。</p>
  <p class="text-left color-gray-500">次要说明文本</p>
</div>`,
  },
  {
    id: "input",
    title: "Input · 输入框",
    description: "components/input.scss",
    css: "styles/components/input.scss",
    html: `<div class="vg-input input-size-md">
  <input placeholder="请输入名称" />
</div>`,
  },
  {
    id: "textarea",
    title: "Textarea · 多行文本",
    description: "components/textarea.scss",
    css: "styles/components/textarea.scss",
    html: `<div class="vg-textarea textarea-size-md">
  <textarea placeholder="请输入描述"></textarea>
</div>`,
  },
  {
    id: "checkbox",
    title: "Checkbox · 复选框",
    description: "components/checkbox.scss",
    css: "styles/components/checkbox.scss",
    html: `<label class="vg-checkboxs">
  <i class="vg-icon ic-checkbox-off"></i>
  <span class="label">未选中</span>
</label>
<label class="vg-checkboxs select">
  <i class="vg-icon ic-checkbox-on"></i>
  <span class="label">已选中</span>
</label>`,
  },
  {
    id: "switch",
    title: "Switch · 开关",
    description: "components/switch.scss",
    css: "styles/components/switch.scss",
    html: `<div class="vg-switch">
  <div class="vg-switch-core"></div>
</div>
<div class="vg-switch on">
  <div class="vg-switch-core"></div>
</div>`,
  },
  {
    id: "radio",
    title: "Radio · 单选框",
    description: "components/radio.scss",
    css: "styles/components/radio.scss",
    html: `<label class="vg-radio">
  <i class="vg-icon ic-radio-off"></i>
  <span class="text">选项一</span>
</label>
<label class="vg-radio select">
  <i class="vg-icon ic-radio-on"></i>
  <span class="text">选项二</span>
</label>`,
  },
  {
    id: "table",
    title: "Table · 表格",
    description: "components/tables.scss",
    css: "styles/components/tables.scss",
    html: `<div class="vg-tables">
  <table>
    <thead>
      <tr><th>名称</th><th>类型</th><th>更新时间</th></tr>
    </thead>
    <tbody>
      <tr><td>品牌主视觉</td><td>图片</td><td>2026-12-06</td></tr>
      <tr><td>产品宣传视频</td><td>视频</td><td>2026-12-05</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    id: "card",
    title: "Card · 卡片",
    description: "components/card.scss",
    css: "styles/components/card.scss",
    html: `<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">品牌升级</p>
    <p class="vg-card-text">2026 年度品牌项目，包含主视觉与延展素材。</p>
  </div>
</div>`,
  },
  {
    id: "breadcrumbs",
    title: "Breadcrumbs · 面包屑",
    description: "components/breadcrumbs.scss",
    css: "styles/components/breadcrumbs.scss",
    html: `<ul class="vg-breadcrumbs">
  <li class="vg-breadcrumbs-li"><a href="#">首页</a></li>
  <li class="vg-breadcrumbs-li"><a href="#">项目</a></li>
  <li class="vg-breadcrumbs-li">品牌升级</li>
</ul>`,
  },
  {
    id: "tabs",
    title: "Tabs · 标签页",
    description: "components/tab.scss",
    css: "styles/components/tab.scss",
    html: `<ul class="vg-tabs">
  <li class="vg-tabs-li select">列表一</li>
  <li class="vg-tabs-li">列表二</li>
  <li class="vg-tabs-li">列表三</li>
</ul>`,
  },
  {
    id: "grid",
    title: "Grid · 栅格",
    description: "base/layout-grid.scss",
    css: "styles/base/layout-grid.scss",
    html: `<div class="row pcol-16">
  <div class="pcol-4">4 列</div>
  <div class="pcol-4">4 列</div>
  <div class="pcol-8">8 列</div>
</div>`,
  },
  {
    id: "type",
    title: "Type · 排版",
    description: "base/layout-type.scss",
    css: "styles/base/layout-type.scss",
    html: `<div class="pcol-40">
  <h1 class="h1">标题一</h1>
  <h2 class="h2">标题二</h2>
  <p class="text-left">正文文本</p>
</div>`,
  },
  {
    id: "loading",
    title: "Loading · 加载",
    description: "components/loading.scss",
    css: "styles/components/loading.scss",
    html: `<div class="vg-loading-text">加载中…</div>`,
  },
  {
    id: "swiper",
    title: "Swiper · 轮播图（slider）",
    description: "components/swiper.scss",
    css: "styles/components/swiper.scss",
    html: `<div class="vg-swiper" style="height: 200px; border-radius: 8px; overflow: hidden; background: #f0f2f1;">
  <div class="swiper-wrapper">
    <div class="item"><div class="swiper-slide">Slide 1</div></div>
    <div class="item"><div class="swiper-slide">Slide 2</div></div>
    <div class="item"><div class="swiper-slide">Slide 3</div></div>
  </div>
  <div class="swiper-pagination">
    <span class="swiper-pagination-bullet"></span>
    <span class="swiper-pagination-bullet"></span>
    <span class="swiper-pagination-bullet"></span>
  </div>
</div>`,
  },
  {
    id: "nav",
    title: "Nav · 导航",
    description: "components/nav.scss",
    css: "styles/components/nav.scss",
    html: `<ul class="nav">
  <li class="nav-li select">首页</li>
  <li class="nav-li">项目</li>
  <li class="nav-li">资源</li>
  <li class="nav-li">设置</li>
</ul>`,
  },
  {
    id: "searchs",
    title: "Search · 搜索",
    description: "components/searchs.scss（模板：tpl_search）",
    css: "styles/components/searchs.scss",
    template: "tpl_search",
    data: { placeholder: "搜索组件" },
  },
  {
    id: "paginations",
    title: "Pagination · 分页",
    description: "components/paginations.scss（模板：pagination）",
    css: "styles/components/paginations.scss",
    template: "pagination",
    data: { total: 42, num: 1, amount: 5 },
  },
  {
    id: "dialog",
    title: "Dialog · 弹窗",
    description: "components/dialog.scss（模板：tpl_dialog_alert）",
    css: "styles/components/dialog.scss",
    template: "tpl_dialog_alert",
    data: { title: "提示", message: "操作成功后不可撤销，请确认。", confirmText: "确定" },
  },
  {
    id: "upload",
    title: "Upload · 上传",
    description: "components/upload.scss（模板：tpl_upload_row）",
    css: "styles/components/upload.scss",
    template: "tpl_upload_row",
    data: {
      key: "avatar",
      title: "头像",
      description: "支持 PNG/JPG，2MB 以内",
      buttonText: "上传",
    },
  },
  {
    id: "aside",
    title: "Aside · 侧边栏",
    description: "components/aside.scss（模板：tpl_app_aside）",
    css: "styles/components/aside.scss",
    template: "tpl_app_aside",
    data: {
      logo: "https://uicdn.funxdata.com/assets/logo.png",
      brand: "funxdata",
      items: [
        { href: "#", title: "项目", icon: "ic-home", active: true },
        { href: "#", title: "素材", icon: "ic-list" },
      ],
    },
  },
];
