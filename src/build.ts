import { buildCss } from "./tools/css.ts";

const [entry, out] = Deno.args;

if (!entry || !out) {
  console.error(
    "用法: deno run --allow-read --allow-write --allow-env --allow-net --allow-sys src/build.ts <入口.css> <输出.css>",
  );
  console.error("示例: deno task build styles/funxui.scss assets/funxui.css");
  Deno.exit(1);
}

const bytes = await buildCss(entry, out);
console.log(`built: ${entry} -> ${out} (${bytes} bytes)`);
