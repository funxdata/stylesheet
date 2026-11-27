import { HttpClient } from "./request.ts";

const request = new HttpClient({
  baseURL: "./docs/",
  timeout: 5000,
});

/** 获取文档内容（.md 按文本返回）。 */
export const load_md = async (path_id: string): Promise<string> => {
  const res = await request.get<string>(path_id + ".md");
  return res.data;
};
