/**
 * 把 GitHub 上 open 状态的 issue 同步到本地 issues/ 目录。
 *
 * 约定见 issues/README.md：
 *   - 一个 issue 一个本地文档，文件名为 `NNN-标题.md`；
 *   - README 的「索引」表记录本地编号与远端 issue 的对应关系；
 *   - 远端已关闭的 issue 删除本地记录。
 *
 * issues/ 只保留在本地，已加入 .gitignore，不随仓库提交。
 *
 * 用法：
 *   deno task issues:sync
 *   deno task issues:sync --dry-run
 *
 * 认证使用 D:/codes/app_secrt/github_token.md 中的 funxdata token，
 * 可用 GITHUB_TOKEN_FILE / GITHUB_ISSUE_REPO 覆盖。
 */
import { join, resolve } from "@std/path";

const ROOT = resolve(".");
const ISSUES_DIR = join(ROOT, "issues");
const README = join(ISSUES_DIR, "README.md");
const TOKEN_FILE = Deno.env.get("GITHUB_TOKEN_FILE") ??
  "D:/codes/app_secrt/github_token.md";
const TOKEN_USER = Deno.env.get("GITHUB_TOKEN_USER") ?? "funxdata";
const REPO = Deno.env.get("GITHUB_ISSUE_REPO") ?? "funxdata/stylesheet";
const DRY_RUN = Deno.args.includes("--dry-run");

interface Issue {
  number: number;
  title: string;
  state: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  body: string | null;
  pull_request?: unknown;
}

interface IndexRow {
  line: number;
  local: string;
  title: string;
  file: string;
  status: string;
  remote: number | null;
  remoteUrl: string;
}

const readToken = async (): Promise<string> => {
  let text: string;
  try {
    text = await Deno.readTextFile(TOKEN_FILE);
  } catch (error) {
    throw new Error(`读取 token 文件失败：${TOKEN_FILE}（${error}）`);
  }
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([^:#]+?)\s*:\s*(\S+)\s*$/);
    if (match && match[1].toLowerCase() === TOKEN_USER.toLowerCase()) {
      return match[2];
    }
  }
  throw new Error(`token 文件中没有 ${TOKEN_USER}：${TOKEN_FILE}`);
};

const api = async <T>(path: string, token: string): Promise<T> => {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "funxdata-stylesheet-issues-sync",
    },
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `GitHub API ${path} 返回 ${response.status}：${body.slice(0, 500)}`,
    );
  }
  return await response.json() as T;
};

const fetchOpenIssues = async (token: string): Promise<Issue[]> => {
  const issues: Issue[] = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await api<Issue[]>(
      `/repos/${REPO}/issues?state=open&per_page=100&page=${page}`,
      token,
    );
    issues.push(...batch.filter((issue) => !issue.pull_request));
    if (batch.length < 100) break;
  }
  return issues.sort((a, b) => a.number - b.number);
};

const parseIndexRows = (lines: string[]): IndexRow[] => {
  const rows: IndexRow[] = [];
  const start = lines.findIndex((line) => line.trim() === "## 索引");
  if (start < 0) return rows;
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("## ")) break;
    if (!line.startsWith("|")) continue;
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells.length < 6 || !/^\d{3}$/.test(cells[1])) continue;
    const titleLink = cells[2].match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!titleLink) continue;
    const remoteLink = cells[4].match(/^\[#(\d+)\]\((https?:\/\/[^)]+)\)$/);
    rows.push({
      line: i,
      local: cells[1],
      title: titleLink[1],
      file: titleLink[2],
      status: cells[3],
      remote: remoteLink ? Number(remoteLink[1]) : null,
      remoteUrl: remoteLink ? remoteLink[2] : "",
    });
  }
  return rows;
};

const slugify = (title: string, number: number): string => {
  const head = title.split(/[，,。；;：:—–|/\\?*"<>]/)[0].trim();
  const slug = head
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)
    .replace(/-+$/g, "");
  return slug || `issue-${number}`;
};

const normalizeBody = (body: string | null): string => {
  const text = (body ?? "").trim();
  if (!text) return "（远端 issue 没有正文。）";
  // 部分 issue 由脚本创建，正文里的换行是字面量 \n。
  if (!text.includes("\n") && text.includes("\\n")) {
    return text.replace(/\\r\\n|\\n/g, "\n");
  }
  return text;
};

/** 把正文标题降一级，避免与本地文档的 `## 背景` 等同级。 */
const demoteHeadings = (body: string): string => {
  let inFence = false;
  return body.split("\n").map((line) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;
    return /^#{1,5}\s/.test(line) ? `#${line}` : line;
  }).join("\n");
};

const buildDocument = (issue: Issue, local: string): string => {
  const created = issue.created_at.slice(0, 10);
  const body = demoteHeadings(normalizeBody(issue.body));
  return [
    `# ${local} ${issue.title}`,
    "",
    "- 状态：待办",
    "- 涉及：",
    `- 远端：<${issue.html_url}>（open，创建于 ${created}）`,
    "",
    "## 背景",
    "",
    `同步自远端 issue [#${issue.number}](${issue.html_url})（open，创建于 ${created}）。`,
    "",
    body,
    "",
    "## 现状",
    "",
    "（待补充）",
    "",
    "## 目标",
    "",
    "（待补充）",
    "",
    "## 建议方案",
    "",
    "（待补充）",
    "",
    "## 验收",
    "",
    "（待补充）",
    "",
  ].join("\n");
};

const ensureRemoteLine = (text: string, issue: Issue): string => {
  const lines = text.split("\n");
  if (lines.some((line) => line.startsWith("- 远端："))) {
    return lines.map((line) =>
      line.startsWith("- 远端：")
        ? `- 远端：<${issue.html_url}>（open，创建于 ${
          issue.created_at.slice(0, 10)
        }）`
        : line
    ).join("\n");
  }
  const status = lines.findIndex((line) => line.startsWith("- 状态："));
  const index = status >= 0 ? status + 1 : 1;
  lines.splice(index, 0, `- 远端：<${issue.html_url}>（open）`);
  return lines.join("\n");
};

const main = async (): Promise<void> => {
  const token = await readToken();
  const remoteIssues = await fetchOpenIssues(token);
  const remoteByNumber = new Map(
    remoteIssues.map((issue) => [issue.number, issue]),
  );

  let readme = await Deno.readTextFile(README);
  const lines = readme.split("\n");
  const rows = parseIndexRows(lines);
  const rowByRemote = new Map<number, IndexRow>();
  for (const row of rows) {
    if (row.remote !== null) rowByRemote.set(row.remote, row);
  }

  let nextNumber = 1;
  for (const row of rows) {
    nextNumber = Math.max(nextNumber, Number(row.local) + 1);
  }
  for (const entry of Deno.readDirSync(ISSUES_DIR)) {
    const match = entry.name.match(/^(\d{3})-/);
    if (match) nextNumber = Math.max(nextNumber, Number(match[1]) + 1);
  }

  const added: { issue: Issue; local: string; file: string }[] = [];
  const refreshed: { issue: Issue; local: string }[] = [];
  const removed: { issueNumber: number; local: string; file: string }[] = [];

  for (const issue of remoteIssues) {
    const row = rowByRemote.get(issue.number);
    if (row) {
      const path = join(ISSUES_DIR, row.file.replace(/^\.\//, ""));
      let text: string;
      try {
        text = await Deno.readTextFile(path);
      } catch {
        const local = row.local;
        const created = buildDocument(issue, local);
        if (!DRY_RUN) await Deno.writeTextFile(path, created);
        added.push({ issue, local, file: row.file });
        continue;
      }
      const updated = ensureRemoteLine(text, issue);
      if (updated !== text) {
        if (!DRY_RUN) await Deno.writeTextFile(path, updated);
        refreshed.push({ issue, local: row.local });
      }
      continue;
    }

    const local = String(nextNumber).padStart(3, "0");
    nextNumber += 1;
    const file = `${local}-${slugify(issue.title, issue.number)}.md`;
    if (!DRY_RUN) {
      await Deno.writeTextFile(
        join(ISSUES_DIR, file),
        buildDocument(issue, local),
      );
    }
    added.push({ issue, local, file });
  }

  for (const row of rows) {
    if (row.remote !== null && !remoteByNumber.has(row.remote)) {
      if (!DRY_RUN) {
        try {
          await Deno.remove(join(ISSUES_DIR, row.file.replace(/^\.\//, "")));
        } catch {
          // 本地文件可能已手工删除。
        }
      }
      removed.push({
        issueNumber: row.remote,
        local: row.local,
        file: row.file,
      });
    }
  }

  const changed = added.length + removed.length > 0;
  if (!changed) {
    console.log(
      `已是最新：远端 ${remoteIssues.length} 个 open issue，本地无变化。`,
    );
    if (refreshed.length) console.log(`更新远端链接：${refreshed.length} 条。`);
    return;
  }

  // 删除已关闭/消失 issue 的索引行。
  const removeLines = new Set(
    rows
      .filter((row) => row.remote !== null && !remoteByNumber.has(row.remote))
      .map((row) => row.line),
  );
  const nextLines = lines.filter((_, index) => !removeLines.has(index));

  // 在索引表末尾追加新增 issue。
  const insertAt = (() => {
    const start = nextLines.findIndex((line) => line.trim() === "## 索引");
    if (start < 0) return nextLines.length;
    let last = start;
    for (let i = start + 1; i < nextLines.length; i++) {
      if (nextLines[i].startsWith("## ")) break;
      if (nextLines[i].startsWith("|")) last = i;
    }
    return last + 1;
  })();
  const newRows = added.map(({ issue, local, file }) =>
    `| ${local} | [${issue.title}](./${file}) | 待办 | [#${issue.number}](${issue.html_url}) |`
  );
  nextLines.splice(insertAt, 0, ...newRows);

  // 在「同步记录」标题后插入本次同步日志。
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
  const logLines: string[] = [
    `${today} 同步远端 issue（\`deno task issues:sync\`）：`,
    "",
  ];
  for (const { issue, local } of added) {
    logLines.push(`- 新增 #${issue.number} → 本地 ${local}：${issue.title}`);
  }
  for (const { issueNumber, local } of removed) {
    logLines.push(
      `- 删除 #${issueNumber} → 本地 ${local}（远端已关闭或不存在）`,
    );
  }
  const logHeading = nextLines.findIndex((line) =>
    line.trim() === "## 同步记录"
  );
  if (logHeading >= 0) {
    const hasBlank = nextLines[logHeading + 1]?.trim() === "";
    nextLines.splice(logHeading + (hasBlank ? 2 : 1), 0, ...logLines, "");
  }

  readme = nextLines.join("\n");
  if (!DRY_RUN) await Deno.writeTextFile(README, readme);

  for (const { issue, local, file } of added) {
    console.log(`+ ${local}  #${issue.number} ${issue.title}  (${file})`);
  }
  for (const { issueNumber, local } of removed) {
    console.log(`- ${local}  #${issueNumber} 远端已关闭或不存在`);
  }
  if (refreshed.length) console.log(`~ ${refreshed.length} 条远端链接已更新`);
  console.log(
    `${
      DRY_RUN ? "[dry-run] " : ""
    }同步完成：远端 ${remoteIssues.length} 个 open issue。`,
  );
};

await main();
