# 样式库架构与改进建议

## 1. 定位

本仓库只维护独立的 CSS 样式库，不包含业务页面、组件模板和图标字体源文件：

| 产物 | 定位 |
| --- | --- |
| `funxui.css` | 最基础的 UI 组件样式（button、input、token 等） |
| `funxchat.css` | chat 类型模板专用样式 |
| `funxdocs.css` | 文档网站专用：布局与 markdown 排版 |

图标字体由独立的 `funxdata/icons` web 包提供。

## 2. 当前结构

```text
styles/
├── styles.css           # 文档站旧入口（Tailwind + light/dark）
├── light.css / dark.css # 兼容入口，指向 themes/
├── themes/
│   ├── light/           # 亮色变量与基础样式
│   └── dark/            # 暗色变量与基础样式
├── tpl/
│   └── chat/            # chat 模板样式源
├── components/          # 基础组件（迁移中，入口 index.css）
├── tokens/              # 设计 token（迁移中）
├── base/                # reset/基础元素（迁移中）
└── entries/
    ├── funxui.css       # 基础组件 + 亮/暗主题
    ├── funxchat.css     # 对话类布局
    └── funxdocs.css     # 文档站布局
assets/                  # 发布产物
src/                     # 文档站运行代码
docs/                    # 文档
```

当前构建关系：

- `styles/styles.css` → Tailwind → `assets/funxdocs.css`
- `styles/tpl/chat/app.css` + `legacy.css` → Tailwind → `assets/funxchat.css`
- `styles/entries/funxui.css` 已建立，等待 `components/` 迁入后生成完整 `assets/funxui.css`
- `index.html` 当前引用 `assets/funxui.css` + `assets/funxdocs.css`

## 3. 对你提出的 6 点建议

### 3.1 `styles` 作为主要样式框架代码

赞同。建议让 `styles/` 成为唯一的样式源目录，`assets/` 只放构建产物，不再手写或长期保留未追溯到源码的 CSS。

### 3.2 每个 tpl 一个对应目录

赞同。建议结构：

```text
styles/tpl/
├── app/
├── material/
├── project/
├── workspace/
├── setting/
├── docs/
└── chat/
```

每个 tpl 目录建议包含：

- `index.css`：该模板的样式入口
- `README.md`：class 契约、依赖的 token、与 `@funxdata/template` 的对应关系

当前 `styles/chat/` 可以迁移到 `styles/tpl/chat/`，但迁移时必须同步更新 `app.css` 里的
`@source "../"` 路径，否则 Tailwind 扫描不到模板类名。

### 3.3 移除历史个人主题

已执行：

- 删除 `styles/liuwenhao/`
- 删除 `styles/lizhixian/`
- 删除 `styles/djh/`
- 删除只包含历史主题引用的 `styles/style.css`
- 更新 `docs/ui/color.md` 的历史主题说明

`styles/` 下现在只保留主线主题（`light/`、`dark/`）、chat 模板样式和文档站入口。

### 3.4 light / dark 主题目录

赞同。建议统一为：

```text
styles/themes/
├── light/
└── dark/
```

主题目录只覆盖变量（颜色、字号、圆角等），不要在主题目录里复制组件结构样式。
主题切换建议继续使用根节点 class（`.light` / `.dark`），未来可考虑
`[data-theme="light"]` 以便和产品项目统一。

### 3.5 index.html 只引用 funxui.css

方向可行，但需要先补齐构建入口。建议：

```text
styles/entries/
├── funxui.css     # 基础 UI 组件入口
├── funxchat.css   # chat 模板入口
└── funxdocs.css   # 文档站入口
```

`styles/entries/funxui.css` 通过 `@import` 引用 `styles` 下的 token、themes、components；
构建后输出 `assets/funxui.css`。`index.html` 只引用 `assets/funxui.css` 需要满足一个前提：
**文档站需要的 markdown/布局样式必须已经包含在 funxui 入口里**。

更推荐的做法是：

- 业务项目：只引 `funxui.css`
- 文档站：引 `funxui.css` + `funxdocs.css`
- 或者额外提供 `styles/entries/funxui-docs.css`，内部 `@import` 两者，`index.html` 只引它

不建议把 `funxdocs.css` 的文档布局直接混进业务用的 `funxui.css`，否则业务页面会带上不需要的样式。

### 3.6 移除 tailwindcss

方向合理，但当前 Tailwind 已经深入到构建链，建议分阶段迁移，不要一次性删除：

1. **新增模块不再写 Tailwind 指令**，优先使用原生 CSS 变量和分层 CSS；
2. 把 `funxdocs.css` 里的布局工具类替换为文档站专用原生类（如 `doc-shell`、`doc-content`）；
3. 把 `styles/styles.css`、`styles/chat/app.css` 里的
   `@import "tailwindcss"` 移除；
4. 从 `deno.json` 移除 `tailwindcss` 依赖；
5. 重新生成产物并做视觉回归。

当前直接删除 Tailwind 会导致：

- 文档站布局工具类（`flex`、`fixed`、`ml-64`、`container` 等）失效；
- `funxchat.css` 和 `funxdocs.css` 无法再通过 Tailwind 生成；
- 页面结构和 markdown 排版出现明显回归。

独立产品项目仍然可以自行使用 Tailwind，只是样式库本身不再依赖它。

## 4. 额外改进建议

1. **入口与产物分离**：`styles/entries/*.css` 作为源入口，`assets/*.css` 由 `deno task build` 生成，禁止手改产物。
2. **建立命名规范**：样式库产物使用 `funxui` / `funxchat` / `funxdocs`；组件 class 使用 `vg-*`、`tpl-*`；避免 `containers` 这类通用名与组件库冲突（文档站已改为 `doc-shell`）。
3. **每个 tpl 提供 class 契约**：和 `@funxdata/template` 的 `docs/style-binding.md` 对齐，明确 template 只输出 class、样式库负责实现。
4. **增加构建校验**：
   - CSS 语法和 lint（stylelint）；
   - 产物体积报告；
   - SHA-256、MIME、CDN 可访问性校验（发布流程已有基础）。
5. **视觉回归测试**：用 Playwright 对文档站和关键组件截图对比，避免布局/主题改动无人发现。
6. **版本策略**：新增入口或文件用 minor；重命名/删除 class 或产物用 major，或至少保留一个版本的兼容别名（例如 `chat.css` → `funxchat.css`）。
7. **主题变量收敛**：历史个人主题已全部移除，主题目录只保留 `light/`、`dark/` 两套。
8. **按需发布**：业务产物不要包含文档站样式；`funxdocs.css` 只发布给文档站使用。
9. **构建工具锁定**：如果短期仍保留 Tailwind，锁定版本并记录在 `deno.json`，避免工具链漂移导致产物变化。
10. **浏览器基线**：明确 Chrome/Edge 100+、Safari 15.4+，继续使用 `color-mix()`、`clamp()` 等现代 CSS，并在文档中记录降级策略。

## 5. 建议的迁移顺序

1. 清理历史目录（`liuwenhao/`、`lizhixian/`、`djh/` 已完成）。
2. 建立 `styles/entries/`、`styles/themes/`、`styles/tpl/` 目录（已完成，`chat/` 已迁移到 `tpl/chat/`）。
3. 把文档站布局类改为原生 CSS，替换 `funxdocs.css` 中的 Tailwind 工具类。
4. 移除 `styles` 中的 Tailwind 指令，重新生成 `funxui.css` / `funxchat.css` / `funxdocs.css`。
5. 调整 `index.html` 的引用（`funxui.css` 或 `funxui-docs.css`），发布新版本并验证。

在完成第 3、4 步之前，不建议删除 Tailwind 依赖，以免文档站和 chat 模板样式回归。
