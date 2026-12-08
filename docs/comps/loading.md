### loading

加载状态用于等待反馈，提供点状动画、旋转器、文字加载与骨架式占位。

#### 示例

```html
<!-- 点状加载 -->
<div class="loading">
  <div class="circle"></div>
  <div class="circle"></div>
  <div class="circle"></div>
  <span class="text">加载中…</span>
</div>

<!-- 旋转器 -->
<div class="loading-spinner"></div>
```

#### 变体

| 类名 | 说明 |
| --- | --- |
| `loading` | 三点跳动 + 阴影动效 |
| `loading .text` | 加载文案 |
| `loading-spinner` | 环形旋转器 |
| `loading-spinner-content` | 旋转器内容容器 |
| `vg-loading` | 区块加载遮罩 |
| `vg-loading-value` | 加载进度值 |
| `vg-loading-text` | 带动态省略号的文字 |
| `vg-loading-chat` | 聊天场景的输入中动画 |

#### 使用建议

| 场景 | 推荐 |
| --- | --- |
| 按钮提交中 | 按钮内 `loading-spinner`，并禁用重复点击 |
| 区块首次加载 | `vg-loading` 覆盖区域 |
| 列表加载更多 | 底部 `loading` + 文案 |
| 页面骨架 | 使用 skeleton（`styles/module/frame/skeleton` 迁移中） |

#### 注意

- 超过 300ms 的等待才显示加载态，避免闪烁
- 加载态必须可区分于空状态：空状态给"暂无数据"，加载给"加载中"
- 不可无限转圈：请求失败时要结束加载并给出重试入口
- 尊重 `prefers-reduced-motion`，减少跳动幅度

#### 无障碍

- 加载容器加 `role="status"` 与 `aria-live="polite"`
- 文字加载状态不要只靠动画表达，保留可读文案
