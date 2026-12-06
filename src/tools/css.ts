import postcss from "npm:postcss";
import postcssImport from "npm:postcss-import";
import autoprefixer from "npm:autoprefixer";
import cssnano from "npm:cssnano";
import { compileScss } from "./sass.ts";

/**
 * 编译 CSS/SCSS 入口：SCSS 先用 Sass 编译，再交给 PostCSS 处理并压缩。
 * 返回产物字节数。
 */
export const buildCss = async (entry: string, out: string): Promise<number> => {
  const source = entry.endsWith(".scss")
    ? compileScss(entry)
    : await Deno.readTextFile(entry);

  const result = await postcss([postcssImport(), autoprefixer(), cssnano()])
    .process(source, { from: entry });

  await Deno.writeTextFile(out, result.css);

  const stat = await Deno.stat(out);
  return stat.size;
};
