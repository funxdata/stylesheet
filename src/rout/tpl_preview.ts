import type { Tpl } from "@funxdata/pages/tplstype";
import {
  app_tpl,
  dashboard_tpl,
  detail_tpl,
  exception_tpl,
  material_tpl,
  project_tpl,
  result_tpl,
  setting_tpl,
  workspace_tpl,
} from "@funxdata/template/uitpl";
import {
  pagination,
  tpl_action,
  tpl_add_card,
  tpl_app_aside,
  tpl_breadcrumbs,
  tpl_design_card,
  tpl_design_grid,
  tpl_media_card,
  tpl_media_grid,
  tpl_page_empty,
  tpl_page_header,
  tpl_page_toolbar,
  tpl_project_card,
  tpl_project_grid,
  tpl_search,
  tpl_section_header,
  tpl_setting_item,
  tpl_setting_list,
  tpl_statistic,
  tpl_tabs,
} from "@funxdata/template/uicomps";
import {
  bindStaticLinks,
  bindThemeSwitch,
  themeModeButtons,
} from "./theme_preview.ts";

/**
 * 页面模板整页预览：用 `@funxdata/template` 的真实整页模板 + `tpl-*` 语义类，
 * 在独立页面里查看整体样式效果（不再用「组合预览」那种把文档页拼进画布的方式）。
 */

const TEMPLATES: Record<string, string> = {
  app_tpl,
  material_tpl,
  workspace_tpl,
  setting_tpl,
  project_tpl,
  dashboard_tpl,
  detail_tpl,
  result_tpl,
  exception_tpl,
  tpl_app_aside,
  tpl_page_header,
  tpl_page_toolbar,
  tpl_action,
  tpl_section_header,
  tpl_page_empty,
  tpl_setting_item,
  tpl_setting_list,
  tpl_tabs,
  tpl_breadcrumbs,
  tpl_media_card,
  tpl_project_card,
  tpl_design_card,
  tpl_add_card,
  tpl_media_grid,
  tpl_project_grid,
  tpl_design_grid,
  tpl_search,
  tpl_statistic,
  tpl_pagination: pagination,
};

/** 侧栏数据：所有整页预览共用。 */
const ASIDE = {
  brand: "Piksel UI",
  logo: "/assets/logo.png",
  home: "/themes/templates",
  items: [
    { title: "素材管理", href: "#", icon: "icon-image", active: true },
    { title: "项目", href: "#", icon: "icon-folder-on" },
    { title: "工作区", href: "#", icon: "icon-layout-horizontal" },
    { title: "设置", href: "#", icon: "icon-setting" },
  ],
  user: { name: "dowell", href: "#", avatar: "/assets/logo.png" },
};

const MEDIA_ACTIONS = [
  { key: "rename", title: "重命名" },
  { key: "download", title: "下载" },
  { key: "delete", title: "删除", variant: "error" },
];

const MEDIA_ITEMS = [
  {
    id: "1",
    name: "网页首页 · 视觉稿",
    updated_at: "2026-12-09",
    cover: "/assets/mock/web-home.svg",
    type_icon: "/assets/mock/web-home.svg",
    actions: MEDIA_ACTIONS,
  },
  {
    id: "2",
    name: "后台仪表盘",
    updated_at: "2026-12-08",
    cover: "/assets/mock/web-dashboard.svg",
    type_icon: "/assets/mock/web-dashboard.svg",
    actions: MEDIA_ACTIONS,
  },
  {
    id: "3",
    name: "品牌海报",
    updated_at: "2026-12-07",
    cover: "/assets/mock/poster-brand.svg",
    type_icon: "/assets/mock/poster-brand.svg",
    actions: MEDIA_ACTIONS,
  },
  {
    id: "4",
    name: "活动海报",
    updated_at: "2026-12-06",
    cover: "/assets/mock/poster-event.svg",
    type_icon: "/assets/mock/poster-event.svg",
    actions: MEDIA_ACTIONS,
  },
  {
    id: "5",
    name: "移动端界面",
    updated_at: "2026-12-05",
    cover: "/assets/mock/mobile-app.svg",
    type_icon: "/assets/mock/mobile-app.svg",
    actions: MEDIA_ACTIONS,
  },
  {
    id: "6",
    name: "宣传册版式",
    updated_at: "2026-12-04",
    cover: "/assets/mock/print-brochure.svg",
    type_icon: "/assets/mock/print-brochure.svg",
    actions: MEDIA_ACTIONS,
  },
  {
    id: "7",
    name: "组件规范",
    updated_at: "2026-12-03",
    cover: "/assets/mock/ui-kit.svg",
    type_icon: "/assets/mock/ui-kit.svg",
    actions: MEDIA_ACTIONS,
  },
];

interface Scenario {
  key: string;
  title: string;
  desc: string;
  tpl: string;
  data: Record<string, unknown>;
}

const SCENARIOS: Scenario[] = [
  {
    key: "material",
    title: "素材管理",
    desc: "页头 + 工具条 + 标签页 + 卡片网格",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "material_tpl",
      pageData: {
        title: "素材管理",
        subtitle: "共 7 个素材 · 最近更新于 2026-12-09",
        actions: [{ key: "upload", title: "上传素材", icon: "icon-plus", variant: "brand" }],
        search: { placeholder: "搜索素材" },
        filters: [{ key: "filter", title: "筛选", icon: "icon-filter" }],
        tabs: [
          { key: "all", title: "全部", active: true },
          { key: "image", title: "图片" },
          { key: "video", title: "视频" },
          { key: "doc", title: "文档" },
        ],
        items: MEDIA_ITEMS,
        empty: { title: "暂无素材", description: "上传第一个素材开始使用", icon: "icon-folder-off" },
      },
    },
  },
  {
    key: "workspace",
    title: "工作区",
    desc: "项目页头 + 标签页 + 面包屑 + 设计文件网格",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "workspace_tpl",
      pageData: {
        title: "品牌项目",
        subtitle: "设计文件与协作成员",
        tabs: [
          { key: "files", title: "文件", active: true },
          { key: "members", title: "成员" },
          { key: "setting", title: "设置" },
        ],
        breadcrumbs: [
          { title: "所有项目", href: "#" },
          { title: "品牌项目" },
        ],
        actions: [{ key: "new-file", title: "新建设计", icon: "icon-plus", variant: "brand" }],
        files: [
          { name: "首页设计", updated_at_display: "12-09 10:24", cover: "", icon_svg: "" },
          { name: "详情页", updated_at_display: "12-08 18:02" },
          { name: "图标组件", updated_at_display: "12-07 09:41" },
          { name: "活动 banner", updated_at_display: "12-06 15:30" },
        ],
        empty: { title: "暂无设计文件", description: "新建设计开始协作", icon: "icon-folder-off" },
      },
    },
  },
  {
    key: "setting",
    title: "设置",
    desc: "页头 + 标签页 + 设置列表 + 分组设置",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "setting_tpl",
      pageData: {
        title: "设置",
        subtitle: "账号、外观与设计软件",
        tabs: [
          { key: "basic", title: "基础设置", active: true },
          { key: "software", title: "设计软件" },
        ],
        items: [
          {
            key: "name",
            title: "昵称",
            description: "显示在协作成员列表",
            input: { placeholder: "请输入昵称", value: "dowell" },
            button: { key: "save-name", title: "保存", size: "sm" },
          },
          {
            key: "avatar",
            title: "头像",
            description: "支持 jpg / png，建议 200×200",
            avatar: "/assets/logo.png",
            button: { key: "upload-avatar", title: "更换", size: "sm" },
          },
          {
            key: "theme",
            title: "主题",
            value: "跟随系统",
            button: { key: "switch-theme", title: "切换", size: "sm" },
          },
        ],
        groups: [
          {
            key: "software",
            title: "设计软件",
            extra: "3 个已授权",
            items: [
              {
                key: "ps",
                title: "Photoshop",
                description: "已授权 · 2027-01-01 到期",
                button: { key: "renew-ps", title: "续费", size: "sm" },
              },
              {
                key: "ai",
                title: "Illustrator",
                description: "已授权 · 2027-03-12 到期",
                button: { key: "renew-ai", title: "续费", size: "sm" },
              },
            ],
          },
        ],
        empty: { title: "暂无设置项", icon: "icon-folder-off" },
      },
    },
  },
  {
    key: "project",
    title: "项目列表",
    desc: "页头 + 工具条 + 新建卡 + 项目卡网格",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "project_tpl",
      pageData: {
        title: "所有项目",
        subtitle: "4 个项目 · 2 个共享给你",
        actions: [{ key: "create", title: "新建项目", icon: "icon-plus", variant: "brand" }],
        search: { placeholder: "搜索项目" },
        filters: [{ key: "archived", title: "已归档", icon: "icon-archive" }],
        pagination: { total: 12, num: 1, amount: 2 },
        addCard: { key: "create-project", title: "创建项目" },
        items: [
          { name: "品牌项目", updated_at: "2026-12-09", icon: "/assets/logo.png" },
          { name: "电商改版", updated_at: "2026-12-05", icon: "/assets/logo.png" },
          { name: "内部工具", updated_at: "2026-11-28", icon: "/assets/logo.png" },
        ],
        empty: { title: "暂无项目", description: "创建一个项目开始协作", icon: "icon-folder-off" },
      },
    },
  },
  {
    key: "dashboard",
    title: "工作台",
    desc: "欢迎区 + 指标卡 + 快捷操作 + 最近活动",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "dashboard_tpl",
      pageData: {
        welcome: "下午好，dowell",
        subtitle: "今天有 3 个设计文件等待确认",
        stats: [
          { title: "素材总数", value: 1286, trendText: "较上周 +12%", icon: "icon-chart" },
          { title: "本周新增", value: 64, trendText: "较上周 +8%", icon: "icon-plus" },
          { title: "协作成员", value: 18, trendText: "本月 +2", icon: "icon-user" },
        ],
        quickActions: [
          { key: "upload", title: "上传素材" },
          { key: "new-project", title: "新建项目" },
          { key: "invite", title: "邀请成员" },
        ],
        activities: [
          { title: "dowell 更新了「首页设计」", time: "10 分钟前" },
          { title: "lily 评论了「详情页」", time: "1 小时前" },
          { title: "系统完成了素材索引", time: "3 小时前" },
        ],
      },
    },
  },
  {
    key: "detail",
    title: "详情页",
    desc: "页头操作 + 描述字段列表（旧 vg 组件）",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "detail_tpl",
      pageData: {
        title: "订单 #20261209",
        subtitle: "创建于 2026-12-09 10:24",
        items: [
          { label: "客户", value: "梵响科技" },
          { label: "金额", value: "¥ 12,800.00" },
          { label: "状态", value: "待确认" },
          { label: "负责人", value: "dowell" },
        ],
        actions: [
          { title: "编辑", key: "edit" },
          { title: "确认", key: "confirm", variant: "brand" },
        ],
      },
    },
  },
  {
    key: "result",
    title: "结果页",
    desc: "操作结果 + 后续操作",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "result_tpl",
      pageData: {
        status: "success",
        title: "上传成功",
        description: "共 6 个素材已加入「品牌项目」",
        actions: [
          { title: "查看素材", href: "#" },
          { title: "继续上传", key: "upload", variant: "brand" },
        ],
      },
    },
  },
  {
    key: "exception",
    title: "异常页",
    desc: "403 / 404 / 500 状态页",
    tpl: "app_tpl",
    data: {
      aside: ASIDE,
      page: "exception_tpl",
      pageData: {
        code: "404",
        title: "页面不存在",
        description: "链接可能已失效，或你没有访问权限。",
        actions: [{ title: "返回首页", href: "#" }],
      },
    },
  },
];

let registered = false;

const getTpl = (): Tpl | undefined =>
  (globalThis as Record<string, unknown>)["TplToHtml"] as Tpl | undefined;

const registerTemplates = (tpl: Tpl): void => {
  if (registered) return;
  const compile = tpl.compile;
  if (!compile) throw new Error("Tpl.compile is not available");

  for (const [name, source] of Object.entries(TEMPLATES)) {
    const compiled = compile.call(tpl, source);
    tpl.loadTemplate(name, compiled);
    tpl.loadTemplate(name, compiled, { async: true });
  }
  registered = true;
};

const scenarioByKey = (key: string): Scenario =>
  SCENARIOS.find((item) => item.key === key) ?? SCENARIOS[0];

const shell = (scenario: Scenario): string => `
<div class="tpl-preview">
  <div class="theme-preview-bar">
    <a class="theme-preview-back" href="/themes/templates">← 页面模板</a>
    <strong class="theme-preview-title">${scenario.title}</strong>
    <span class="theme-preview-desc">${scenario.desc}</span>
    <select class="theme-chat-select" data-tpl-scenario>
      ${SCENARIOS.map((item) =>
        `<option value="${item.key}"${item.key === scenario.key ? " selected" : ""}>${item.title}</option>`
      ).join("")}
    </select>
    ${themeModeButtons()}
  </div>
  <div class="tpl-preview-stage" id="tpl-preview-stage"></div>
</div>
`;

const bindScenarioSelect = (): void => {
  const select = document.querySelector<HTMLSelectElement>("[data-tpl-scenario]");
  select?.addEventListener("change", () => {
    if (select.value) location.href = `/themes/tpl-${select.value}`;
  });
};

export const renderTplPreview = async (
  container: HTMLElement,
  scenarioKey: string,
): Promise<void> => {
  const scenario = scenarioByKey(scenarioKey);
  document.title = `${scenario.title} · 页面模板预览`;
  container.innerHTML = shell(scenario);
  bindThemeSwitch();
  bindScenarioSelect();

  const stage = document.getElementById("tpl-preview-stage");
  if (!stage) return;

  const TplToHtml = getTpl();
  if (!TplToHtml) {
    stage.innerHTML = `<p class="theme-preview-loading">模板渲染器未加载。</p>`;
    return;
  }

  try {
    registerTemplates(TplToHtml);
    stage.innerHTML = await TplToHtml.renderAsync(scenario.tpl, scenario.data);
    bindStaticLinks(stage);

    // 素材墙使用紧凑规格（模板后续也可直接输出修饰类）
    if (scenario.key === "material") {
      stage.querySelector(".tpl-grid")?.classList.add("tpl-grid--compact");
      for (const card of stage.querySelectorAll(".tpl-card")) {
        card.classList.add("tpl-card--compact");
      }
      for (const add of stage.querySelectorAll(".tpl-add-card")) {
        add.classList.add("tpl-add-card--compact");
      }
    }

    // 预览里的标签页可点击切换选中态；没有 key 时清掉 data-tab="undefined"
    for (const tab of stage.querySelectorAll<HTMLElement>(".tpl-tabs-item")) {
      if (tab.dataset.tab === "undefined") delete tab.dataset.tab;
      tab.addEventListener("click", () => {
        const group = tab.closest(".tpl-tabs");
        if (!group) return;
        for (const sibling of group.querySelectorAll<HTMLElement>(".tpl-tabs-item")) {
          sibling.classList.remove("is-active");
          sibling.setAttribute("aria-selected", "false");
        }
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
      });
    }
  } catch (error) {
    stage.innerHTML = `<p class="theme-preview-loading">页面渲染失败：${String(error)}</p>`;
  }
};
