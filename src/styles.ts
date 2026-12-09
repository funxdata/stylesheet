/**
 * 样式加载器：开发环境加载 SCSS（dev server 实时编译），生产加载 assets 构建产物。
 *
 * - 开发判断：`src/dev.ts` 注入 `globalThis.__DEV__ = true`；
 *   直接以 8864 端口打开时也视为开发环境。
 * - 生产：加载 `assets/*.css`（funxmark / funxui / funxdocs）。
 * - 图标字体来自外部 icons 包，两种环境共用。
 *
 * 由 `src/app.ts` 顶部引入，代替 index.html 里的静态 <link>。
 */

const isDev = (globalThis as Record<string, unknown>)["__DEV__"] === true ||
  location.port === "8864";

const version = "0.1.0";

const entries = isDev
  ? [
    "styles/funxmark.scss",
    "styles/funxui.scss",
    "styles/funxchat.scss",
    "styles/funxdocs.scss",
  ]
  : [
    "assets/funxmark.css",
    "assets/funxui.css",
    "assets/funxchat.css",
    "assets/funxdocs.css",
  ];

const ICONS_CSS = `https://packages.funxdata.com/webs/icons/${version}/ic.css`;

const addStyle = (href: string): void => {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.dataset.appStyle = "true";
  document.head.appendChild(link);
};

for (const path of entries) addStyle(`./${path}`);
addStyle(ICONS_CSS);
