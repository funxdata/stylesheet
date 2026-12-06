/**
 * 从 styles/base/layout-type.scss 的原子类生成 styles/base/mixins-_utility.scss。
 *
 * 原子类与 mixin 保持单一数据源：类名、声明只在 layout-type.scss 维护，
 * 这里把它们同步成同名 mixin，供组件通过 `@include` 复用。
 *
 * 用法：
 *   deno run --allow-read --allow-write src/tools/gen_utility.ts
 *   deno run --allow-read --allow-write src/tools/gen_utility.ts --check
 */
import { resolve } from "@std/path";

const ROOT = resolve(".");
const SOURCE = `${ROOT}/styles/base/layout-type.scss`;
const TARGET = `${ROOT}/styles/base/mixins-_utility.scss`;

const HEADER = `// 工具类 mixin：与 layout-type 的原子类共用同一份声明
// 该文件由 src/tools/gen_utility.ts 自动生成，请勿手工修改
@use "./mixins-__variable" as *;
@use "./mixins-_visibility" as *;
@use "./mixins-_overlay" as *;
@use "./mixins-_scrollbar" as *;
@use "./mixins-_text-truncate" as *;

`;

/** 与已有 mixin 重名的类：直接复用已有定义，不重复生成。 */
const collectExistingMixins = async (): Promise<Set<string>> => {
  const names = new Set<string>();
  for await (const entry of Deno.readDir(`${ROOT}/styles/base`)) {
    if (!entry.name.endsWith(".scss")) continue;
    if (!entry.name.startsWith("mixins-") || entry.name === "mixins-_utility.scss") continue;
    const text = await Deno.readTextFile(`${ROOT}/styles/base/${entry.name}`);
    for (const match of text.matchAll(/@mixin\s+([a-zA-Z0-9_-]+)/g)) {
      names.add(match[1]);
    }
  }
  return names;
};

interface Rule {
  selectors: string[];
  body: string;
}

const parseLayoutType = (text: string): Rule[] => {
  const rules: Rule[] = [];
  for (const line of text.split("\n")) {
    const match = line.match(/^(\.(?:[a-zA-Z0-9_\\%.-])+(?:,\s*\.[a-zA-Z0-9_\\%.-]+)*)\s*\{([^{}]*)\}\s*;?\s*$/);
    if (!match) continue;
    const body = match[2].trim();
    if (!body) continue;
    const selectors = match[1]
      .split(",")
      .map((selector) => selector.trim().slice(1));
    if (selectors.some((name) => !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(name))) continue;
    rules.push({ selectors, body });
  }
  return rules;
};

const generate = (rules: Rule[], existing: Set<string>): { content: string; count: number } => {
  const seen = new Set<string>();
  const lines: string[] = [];
  for (const rule of rules) {
    if (rule.selectors.some((name) => existing.has(name))) continue;
    for (const name of rule.selectors) {
      if (seen.has(name)) continue;
      seen.add(name);
      lines.push(`@mixin ${name} { ${rule.body} }`);
    }
  }
  return { content: HEADER + lines.join("\n") + "\n", count: lines.length };
};

const source = await Deno.readTextFile(SOURCE);
const rules = parseLayoutType(source);
const existing = await collectExistingMixins();
const { content, count } = generate(rules, existing);

const check = Deno.args.includes("--check");
if (check) {
  const current = await Deno.readTextFile(TARGET).catch(() => "");
  if (current !== content) {
    console.error(
      `mixins-_utility.scss 与 layout-type.scss 不同步（${count} 个 mixin），请运行 deno run --allow-read --allow-write src/tools/gen_utility.ts 重新生成。`,
    );
    Deno.exit(1);
  }
  console.log(`mixins-_utility.scss 已同步（${count} 个 mixin）`);
} else {
  await Deno.writeTextFile(TARGET, content);
  console.log(`已生成 ${TARGET}（${count} 个 mixin）`);
}
