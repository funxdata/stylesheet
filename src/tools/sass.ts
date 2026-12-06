import * as sass from "npm:sass";
import { dirname, fromFileUrl, resolve, toFileUrl } from "@std/path";

/** Sass 保留为 CSS @import 的语句，编译后需改写为绝对路径。 */
const CSS_IMPORT = /@import\s+(['"])([^'"]+)\1/g;

/** 把相对入口目录的路径改写为绝对路径，避免产物落到临时文件后基准漂移。 */
const absolutize = (dir: string) => (whole: string, quote: string, url: string) => {
  if (!url.startsWith("./") && !url.startsWith("../")) return whole;
  return `${whole.slice(0, whole.indexOf(quote))}${quote}${resolve(dir, url).split("\\").join("/")}${quote}`;
};

export interface CompiledScss {
  css: string;
  /** 编译时实际加载过的文件（入口 + 所有 @import 依赖），用于缓存失效。 */
  deps: string[];
}

const fileDeps = (urls: URL[]): string[] =>
  urls
    .filter((url) => url.protocol === "file:")
    .map((url) => fromFileUrl(url));

/** 编译 SCSS 入口，返回 CSS 文本与依赖文件列表。 */
export const compileScssWithDeps = (entry: string): CompiledScss => {
  const abs = resolve(entry);
  const dir = dirname(abs);
  const source = Deno.readTextFileSync(abs);

  const result = sass.compileString(source, {
    url: toFileUrl(abs),
    style: "expanded",
    loadPaths: [".", "styles", "styles/base"],
    silenceDeprecations: [
      "color-functions",
      "global-builtin",
      "slash-div",
    ],
  });

  return {
    css: result.css.replace(CSS_IMPORT, absolutize(dir)),
    deps: [abs, ...fileDeps(result.loadedUrls)],
  };
};

/** 编译 SCSS 入口，返回 CSS 文本。 */
export const compileScss = (entry: string): string =>
  compileScssWithDeps(entry).css;
