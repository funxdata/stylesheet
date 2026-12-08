# 图标缺失清单（提交到 funxdata/icons）

- 关联：`src/rout/icons.ts`（图标页）、`icons` web 包（`https://packages.funxdata.com/webs/icons/0.1.0/ic.css`）
- 目标仓库：<https://github.com/funxdata/icons>
- 状态：已解决（2026-12-08）
- 解决方式：图标页改为从 `ic.json` 读取全量图标名（`src/cloudapi/icons.ts`），
  不再手写列表。页面现在只展示 icons 包真实存在的图标，缺失问题不会再出现；
  下方清单仅作历史记录，未再向 icons 仓库提交新增需求。

## 对比结果

| 项 | 数量 |
| --- | --- |
| 图标包现有类名（`0.1.0`） | 150 |
| 图标页使用的图标 | 87 |
| 包内缺失（页面不显示） | **58** |

图标包类名格式为 `.icon-xxx:before`，图标页使用 `<i class="ic icon-xxx">`；
缺失的 58 个图标没有对应 `:before` 定义，页面只显示空白。

## 缺失清单与建议

### A. 可用现有图标近似替换（改页面图标名即可）

| 页面使用 | 建议替换为 |
| --- | --- |
| `icon-activity` | `icon-chart` |
| `icon-application` | `icon-app` |
| `icon-apps` | `icon-app` |
| `icon-attachment` | `icon-paperclip` |
| `icon-bell` 已有 → 无 | — |
| `icon-bottom` | `icon-down` |
| `icon-check-item` | `icon-checkbox-on` |
| `icon-clock` | `icon-time` |
| `icon-customer-service` | `icon-headphones` |
| `icon-dashboard` | `icon-layout-horizontal` |
| `icon-file-common` | `icon-file` |
| `icon-folder` | `icon-folder-on` |
| `icon-forward` | `icon-right` |
| `icon-hide` | `icon-eye-off` |
| `icon-info-circle` | `icon-help` |
| `icon-loading` | `icon-rotate` |
| `icon-location` | `icon-dingwei` |
| `icon-mail` | `icon-message` |
| `icon-menu` | `icon-list` |
| `icon-notification` | `icon-bell` |
| `icon-pause-circle` | `icon-circle` |
| `icon-play-circle` | `icon-circle` |
| `icon-plus-circle` | `icon-plus` |
| `icon-prompt` | `icon-tip` |
| `icon-question` | `icon-help` |
| `icon-refresh` | `icon-rotate` |
| `icon-rocket` | `icon-upgrade` |
| `icon-safe` | `icon-eye` |
| `icon-stop` | `icon-square` |
| `icon-success` | `icon-checkbox-on` |
| `icon-switch` | `icon-toggle` |
| `icon-text` | `icon-h` |
| `icon-tips` | `icon-tip` |
| `icon-tools` | `icon-setting` |
| `icon-trash` | `icon-delete` |
| `icon-upload` | `icon-cloud-up` |

### B. 需要图标包补充（找不到合适近似）

| 缺失图标 | 建议语义 |
| --- | --- |
| `icon-arrow-down` | 向下箭头（包内只有 `icon-arrow-up`，建议补齐四个方向） |
| `icon-arrow-left` | 向左箭头 |
| `icon-arrow-right` | 向右箭头 |
| `icon-browse` | 浏览/预览 |
| `icon-calendar` | 日历 |
| `icon-collection-filling` | 收藏（实心） |
| `icon-facebook` | Facebook 品牌图标 |
| `icon-heart-filling` | 收藏/喜欢（实心，包内是 `icon-heart-filled`，命名需统一） |
| `icon-image` | 图片 |
| `icon-image-error` | 图片加载失败 |
| `icon-link` | 链接 |
| `icon-lock` | 锁 |
| `icon-map` | 地图 |
| `icon-mobile-phone` | 手机 |
| `icon-notification-filling` | 通知（实心） |
| `icon-password` | 密码 |
| `icon-star-filling` | 星标（实心，包内只有 `icon-star`） |
| `icon-task-filling` | 任务（实心） |
| `icon-tick-circle` | 勾选圆圈 |
| `icon-time-filling` | 时间（实心） |
| `icon-twitter` | Twitter/X 品牌图标 |
| `icon-unlock` | 解锁 |
| `icon-save` 已有 → 无 | — |

> 实心变体建议统一命名：`icon-*-filling` 与现有 `icon-heart-filled`、`icon-sun-filling` 不一致，
> 建议图标包统一为 `icon-*-filling` 或 `icon-*-filled` 二选一。

### C. 方向/状态类缺失（建议成组补齐）

- 箭头：`icon-arrow-down`、`icon-arrow-left`、`icon-arrow-right`（现有 `icon-arrow-up`）
- 实心：`icon-heart-filling`、`icon-star-filling`、`icon-notification-filling`、`icon-task-filling`、`icon-time-filling`、`icon-collection-filling`
- 圆形状态：`icon-tick-circle`、`icon-check-circle`、`icon-play-circle`、`icon-pause-circle`、`icon-plus-circle`

## 提交建议

1. 优先按 A 组在页面侧改名，减少图标包新增量。
2. B 组按“图标名 + 语义 + 使用页面”向 <https://github.com/funxdata/icons/issues> 提交。
3. C 组作为成组需求提交（方向箭头、实心变体、圆形状态），便于图标包批量补齐。
4. 图标包升级后，回到 `src/rout/icons.ts` 更新 `icons_json_data` 并验证页面显示。
