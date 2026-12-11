# 017 Windows 清单 checksums 停留在 1.0.8 旧值，Windows 端更新失败

- 状态：进行中
- 涉及：`dytes.json`（发布清单）、`.github/workflows/release.yml`、CDN 上 `webs/stylesheet/*/dytes.json`
- 远端：<https://github.com/funxdata/stylesheet/issues/33>（open）

## 背景

2026-12-10 收到 Windows 用户反馈：`dytes update` 拉取 stylesheet 时校验失败，`funxui.css`
被删除，界面样式缺失。同类问题在 `dytescn/ui#1`、`dytescn/ui#2` 已有记录。

## 现状

（2026-12-10 核对线上 CDN）

| 对象 | size | SHA-256 |
| --- | --- | --- |
| `webs/stylesheet/1.2.6/funxui.css`（实际对象） | 212878 | `516f40ea…44c7e11` |
| 清单 `linux/funxui.css` | 212878 | `516f40ea…44c7e11`（正确） |
| 清单 `windows/funxui.css` | **250845** | `bdca59cc…3aedec7d`（陈旧） |
| 清单 `funxui.css`（无前缀） | **250845** | `bdca59cc…3aedec7d`（陈旧） |

- 250845 是 1.0.4–1.0.8 时期 `funxui.css` 的大小；1.1.0 起对象依次变为
  185750 / 192916 / 195044 / 196855 / 211719 / 212878，`windows/` 与无前缀条目未跟着更新。
- 发布在 Linux CI 上执行，`dytes publish` 只写入 `linux/<文件>` 形式的 key；合并既有远端
  清单时保留未知 key，旧值因而长期残留。
- Windows 端按 `windows/funxui.css` → `funxui.css` 的顺序取校验值，命中 250845，
  与实际 212878 不符，`verify_file` 判定失败并删除文件。
- `release.yml` 的「Verify CDN artifacts」只比对对象内容与 `git HEAD` blob 的 SHA-256，
  没有校验清单 `checksums` 条目，因此该问题不会让发布流水线失败。

2026-12-10 发布 1.2.7（`5703399`，tag `v1.2.7`）后复现：产物 `funxui.css` 为 212878 字节，
但 `webs/stylesheet/1.2.7/dytes.json` 与未版本化 `webs/stylesheet/dytes.json` 中
`windows/funxui.css`、无前缀 `funxui.css` 仍是 250845 / `bdca59cc…`。说明新版本清单继续
继承旧值，单纯重新发版不能止血。

2026-12-10 发布 1.2.8（`2662e5e`，tag `v1.2.8`，由 main 合并后打包）后部分好转：

- 版本化清单 `webs/stylesheet/1.2.8/dytes.json` 的 `windows/funxui.css` 与无前缀
  `funxui.css` 已刷新为 212878 / `516f40ea…`，与对象一致；
- 未版本化 `webs/stylesheet/dytes.json` **没有随 1.2.8 更新**：`version` 仍是 `1.2.7`，
  `windows/funxui.css` 与无前缀 `funxui.css` 仍为 250845 / `bdca59cc…`
  （`Last-Modified` 停在 1.2.7 发布时间）；
- 1.2.8 清单里另有历史遗留键 `windows/funxicon.css`（7487）与无前缀
  `funxicon.css`（7564）不一致，`funxicon.css` 不在 `exports` 中。

因此根因（`dytes publish` 的清单合并 / 未版本化清单更新）仍未解决，仍可能复发；
`release.yml` 的自检也还需覆盖清单 checksums。

## 目标

Windows 上 `dytes update` 能正常通过校验；清单中每个 checksums key 的 `size` / `sha256`
都与实际对象一致，且后续发布不再产生平台前缀的陈旧条目。

## 建议方案

1. **止血**：修正 CDN 上未版本化 `webs/stylesheet/dytes.json` 的 `version` 与
   `windows/funxui.css`、无前缀 `funxui.css`（212878 / `516f40ea…`），并确认
   `dytes publish` 会更新未版本化清单；版本化 1.2.8 清单已正确，可作为对照。
2. **根治**：在 `dytes publish` 合并逻辑里，对象不区分平台时按文件统一刷新所有平台前缀
   的值，或在清单中显式标注平台无关（阻塞点在 `dytescn/dytes`，需先提 issue）。
3. **自检**：在 `release.yml` 的校验步骤中读取本次发布的 `dytes.json`，逐条比对
   `checksums[key].size` 与对象实际长度、`sha256` 与下载内容摘要，不一致即失败。
4. 可选：`dytes update` 校验失败时保留旧文件而不是直接删除，降低用户样式缺失的影响。

## 验收

- CDN 上 `webs/stylesheet/1.2.6/dytes.json` 的 `windows/funxui.css`、`funxui.css`
  两项 size 为 212878，sha256 为 `516f40ea2ad5bbf02c1a69b692d479d0b1fa94a78c62365ff25b7b24d44c7e11`；
- Windows 上 `dytes update` 不再删除 `funxui.css`，`dytes update --check` 不再提示有更新；
- `release.yml` 对清单 checksums 与实际对象的一致性做自动校验。

## 关联

- 远端 #33：<https://github.com/funxdata/stylesheet/issues/33>
- `dytescn/ui#1`、`dytescn/ui#2`：同类 checksums 与产物不一致问题。
