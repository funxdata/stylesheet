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
| 014 | [整页模板 `tpl-*` 语义类缺失（78 个）](./014-tpl-语义类缺失.md) | 已完成 | [#30](https://github.com/funxdata/stylesheet/issues/30) |
| 015 | [整页模板工具类缺失（flex / 间距 / 字号 / 文字色 / 宽高百分比）](./015-模板工具类缺失.md) | 已完成 | [#31](https://github.com/funxdata/stylesheet/issues/31) |
| 016 | [组件模板使用的 `vg-*` 类缺失（rate / statistic / input-group 等）](./016-vg-组件类缺失.md) | 已完成 | [#32](https://github.com/funxdata/stylesheet/issues/32) |

2026-12-09 同步远端 open issue；结论：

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
