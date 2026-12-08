import { HttpClient } from "./request.ts";

const request = new HttpClient({
  baseURL: "./docs/",
  timeout: 5000,
});

/** 获取文档内容（.md 按文本返回）；guide 首页读取仓库根目录 README.md。 */
export const load_md = async (path_id: string): Promise<string> => {
  if (path_id === "/guide/home") {
    const res = await fetch("./README.md");
    return await res.text();
  }
  const res = await request.get<string>(path_id + ".md");
  return res.data;
};
