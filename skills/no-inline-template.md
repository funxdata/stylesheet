# 规范：`src/` 内禁止手写模板结构

- 状态：生效中（2026-12-07）
- 适用范围：`src/**/*.ts`、`src/**/*.html`，包含文档站布局、developer 示例与页面模板
- 关联仓库：`@funxdata/template`（<https://github.com/funxdata/template>）

## 规则

1. `src/` 内的代码**不允许**手写 `div` 或其他模板结构，包括：
   - 模板字符串里的 HTML（`` `<div class="...">...</div>` ``）；
   - `innerHTML = "..."` 或字符串拼接出的 HTML；
   - 在 `.html` 文件里直接铺页面结构。
2. 页面结构、组件结构统一引用 `@funxdata/template` 提供的模板：
   - `@funxdata/template/uicomps`：组件模板；
   - `@funxdata/template/uiele`：基础元素模板；
   - `@funxdata/template/uitpl`：页面模板。
3. template 中不存在所需结构时：
   - 向 <https://github.com/funxdata/template/issues> 提交 issue，写清页面/组件、结构、期望的 class 契约；
   - 可以在本仓库 `issues/` 记一条索引，链接到 template 的 issue，便于跟踪；
   - 在 template 提供之前，**不得**在 `src/` 内自行实现该结构。确需临时占位时，必须在代码注释和提交说明里标注 template issue 链接，并在 template 发布后移除。
4. 样式只写在 `styles/` 下，模板只输出 class，不写内联样式（与 template 的 style-binding 约定一致）。

## 反例

```ts
// src/html/xxx.ts
export const header = `<header class="doc-header"><div>...</div></header>`;
```

```ts
// src/developer/modules.ts
html: `<div class="vg-card"><div class="vg-card-body">...</div></div>`,
```

## 正例

```ts
import { card_tpl } from "@funxdata/template/uicomps";

const html = TplToHtml.renderString(card_tpl, data);
```

## 存量代码

以下位置仍有手写结构，属于待迁移存量，新改动不得继续新增：

- `src/html/aside.ts`、`header.ts`、`docmain.ts`、`icons.ts`
- `src/developer/modules.ts` 的 `html` 字段
- `src/developer/chat/*.ts`、`src/developer/app.ts` 等模板字符串

迁移按模块逐步进行，每次迁移在提交说明里写清对应的 template 模板与 issue 链接。

## 检查方式

- 评审清单：在 `src/` 内搜索 `<div`、`innerHTML`、`` ` `` 模板字符串中的标签。
- 后续可加 lint 规则（例如禁止 `src/**` 出现 `<div`），在 CI 中校验。
