/**
 * 元素（ele）文档导航数据，对应 docs/ele/*.md。
 * 只放原子元素与基础 token：颜色/字号/阴影/过渡、栅格/布局/适配、按钮与各类基础控件。
 */
export const data_ele_json = [
  {
    name: "基础",
    haschild: true,
    item: [
      { name: "color", title: "Color 颜色", rout: "/ele/color", haschild: false },
      {
        name: "typography",
        title: "Typography 排版",
        rout: "/ele/typography",
        haschild: false,
      },
      { name: "shadow", title: "Shadow 阴影", rout: "/ele/shadow", haschild: false },
      {
        name: "transitions",
        title: "Transitions 过渡",
        rout: "/ele/transitions",
        haschild: false,
      },
    ],
  },
  {
    name: "布局",
    haschild: true,
    item: [
      { name: "grid", title: "Grid 栅格", rout: "/ele/grid", haschild: false },
      { name: "layout", title: "布局和排版", rout: "/ele/layout", haschild: false },
      {
        name: "adaptation",
        title: "Adaptation 适配",
        rout: "/ele/adaptation",
        haschild: false,
      },
    ],
  },
  {
    name: "元素",
    haschild: true,
    item: [
      { name: "buttons", title: "Buttons 按钮", rout: "/ele/buttons", haschild: false },
      { name: "badges", title: "Badges 徽标", rout: "/ele/badges", haschild: false },
      { name: "chips", title: "Chips 标签块", rout: "/ele/chips", haschild: false },
      { name: "link", title: "Link 链接", rout: "/ele/link", haschild: false },
      { name: "divider", title: "Divider 分隔线", rout: "/ele/divider", haschild: false },
      { name: "list", title: "List 列表", rout: "/ele/list", haschild: false },
      { name: "image", title: "Image 图片", rout: "/ele/image", haschild: false },
      { name: "icon", title: "Icon 图标", rout: "/ele/icon", haschild: false },
      { name: "text", title: "Text 文本", rout: "/ele/text", haschild: false },
      { name: "textarea", title: "Textarea 文本域", rout: "/ele/textarea", haschild: false },
      { name: "searchs", title: "Searchs 搜索框", rout: "/ele/searchs", haschild: false },
      { name: "select", title: "Select 下拉", rout: "/ele/select", haschild: false },
      { name: "range", title: "Range 范围", rout: "/ele/range", haschild: false },
      { name: "switch", title: "Switch 开关", rout: "/ele/switch", haschild: false },
      {
        name: "checkboxes",
        title: "Checkboxes 复选框",
        rout: "/ele/checkboxes",
        haschild: false,
      },
      { name: "radio", title: "Radio 单选框", rout: "/ele/radio", haschild: false },
      { name: "label", title: "Label 标签", rout: "/ele/label", haschild: false },
    ],
  },
];
