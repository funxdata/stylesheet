### drawer

抽屉从侧边滑出，承载设置、详情、筛选等不需要离开当前页面的内容，使用 `vg-drawers`。

#### 示例

```html
<div class="vg-drawers-container">
  <div class="vg-drawers">
    <div class="vg-drawers-header">筛选条件</div>
    <div class="vg-drawers-body">
      <!-- 表单 / 筛选内容 -->
    </div>
    <div class="vg-drawers-footer">
      <button class="vg-btn">重置</button>
      <button class="vg-btn btn-type-brand">应用</button>
    </div>
  </div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-drawers-container` | 遮罩层 |
| `vg-drawers` | 抽屉面板 |
| `vg-drawers-header` | 标题栏（含关闭） |
| `vg-drawers-body` | 内容区，超出时内部滚动 |
| `vg-drawers-footer` | 底部操作区 |
| `vg-drawers-module-footer` | 模块化底部（更紧凑） |

#### 与 dialog 的选择

| 场景 | 推荐 |
| --- | --- |
| 简短确认 | `dialog` |
| 长表单、筛选、详情 | `drawer` |
| 需要边看列表边编辑 | `drawer` |
| 强中断、必须立即处理 | `dialog` |

#### 使用建议

- 抽屉宽度与内容匹配，筛选用窄抽屉，详情用宽抽屉
- 头部和底部固定，只让 `vg-drawers-body` 滚动
- 关闭前若有未保存修改，需要二次确认
- 移动端优先使用全屏抽屉

#### 无障碍

- 遮罩设置 `role="dialog"` 与 `aria-modal="true"`
- 打开时把焦点移入抽屉，并锁定背景滚动
- 提供明确的关闭按钮与 `Esc` 关闭方式

#### 样式补充（2026-12）

- `vg-drawers--left`：左侧抽屉（默认右侧）
- `vg-drawers--sm` / `vg-drawers--lg`：窄/宽抽屉
- 头部与底部固定，仅 `vg-drawers-body` 内部滚动
- 窄屏（≤768px）自动全屏，允许宽度覆盖
- 底部操作默认右对齐，`vg-drawers-module-footer` 为紧凑版
