# issues

样式库后续优化事项的清单。一个问题一个文档，按编号递增；已完成并关闭的事项会删除本地记录。

## 怎么新增

1. 复制下面的模板到 `issues/NNN-短标题.md`（编号顺延）。
2. 在下方索引表补一行。
3. 状态用：`待办` / `进行中` / `已完成` / `搁置`。

```md
# NNN 标题

- 状态：待办
- 涉及：`路径/文件`

## 背景

为什么会有这个问题。

## 现状

当前实现与具体位置。

## 目标

做完之后是什么样。

## 建议方案

可选的实现路径，列出取舍。

## 验收

可检查的条件。
```

## 索引

| 编号 | 事项 | 状态 | 远端 |
| --- | --- | --- | --- |
| 017 | [Windows 清单 checksums 停留在 1.0.8 旧值，Windows 端更新失败](./017-windows-checksums-陈旧.md) | 进行中 | [#33](https://github.com/funxdata/stylesheet/issues/33) |

## 同步记录

2026-12-10 同步远端 issue：

- `#30`、`#31`、`#32` 已关闭（completed），对应 014 / 015 / 016 已完成并随关闭删除本地记录；
  落点见 [`docs/dev/tpl-mapping.md`](../docs/dev/tpl-mapping.md)。
- 新增 `#33`（Windows 清单 checksums 陈旧），已建本地记录 017。核对线上 CDN：
  `webs/stylesheet/1.2.6/funxui.css` 实际 212878 字节 / `516f40ea…`，而清单
  `windows/funxui.css` 与无前缀 `funxui.css` 仍是 250845 / `bdca59cc…`，与 issue 描述一致。
- 当前远端无其它 open issue。
- 2026-12-10 发布 1.2.7（`5703399`）后复核：CDN 产物大小正确，但
  `webs/stylesheet/1.2.7/dytes.json` 的 `windows/funxui.css` / 无前缀 `funxui.css`
  仍为 250845 / `bdca59cc…`，017 未解决，普通发版不能刷新旧 key。
- 2026-12-10 发布 1.2.8（`2662e5e`，main 合并后打包）：版本化清单的
  `windows/funxui.css` / 无前缀 `funxui.css` 已正确（212878 / `516f40ea…`），
  但未版本化 `webs/stylesheet/dytes.json` 仍停在 1.2.7 且保留旧值，017 继续跟踪。

2026-12-09 同步远端 issue：

- `#30`、`#31` 的现象在 1.2.4 上仍成立，已建本地记录 014 / 015。
- `#32` 部分完成：`vg-menus`、`vg-aside-chatgpt-header/-footer` 已在 `funxui.css` 实现，
  仍缺 `vg-rate*`、`vg-statistic`、`vg-input-group`、`vg-drawers-module-title`、`vg-img`
  （见 016），本地标「进行中」。
- `#29`（`doc-aside-group` 上下间距过大）已在 `444b2fd` 修复（`.doc-aside-groups` 改为
  `gap: 0.375rem`，标题改为 `margin: 0` + `padding: 0.375rem 0.5rem`，箭头旋转表示展开态），
  按本约定不再保留本地记录；远端 #29 已评论并关闭。

2026-12-09 修复 014 / 015 / 016，落点见 [`docs/dev/tpl-mapping.md`](../docs/dev/tpl-mapping.md)：

- 新增 `styles/components/tpl-shell.scss`、`tpl-page.scss`、`tpl-card.scss`、
  `tpl-form.scss`、`tpl-setting.scss`，覆盖 014 的 78 个 `tpl-*` 类；`tpl-thread-*`
  与 `tpl-chat-*` 同属 chat 主题，放在 `styles/components/chat.scss`（随 `funxchat.css` 发布）。
- 新增 `styles/base/layout-utilities.scss`，把 015 列的通用工具类收进 `funxui.css`。
- 新增 `styles/element/rate.scss`、`styles/components/statistic.scss`，并在
  `styles/components/input.scss`、`drawer.scss` 补 `vg-input-group`、
  `vg-drawers-module` / `vg-drawers-module-title`。`vg-img` 属旧演示脚本，不提供样式。
- `assets/funxui.css`、`assets/funxchat.css` 已按新源码重建，类覆盖与浏览器计算样式
  均已验证。
