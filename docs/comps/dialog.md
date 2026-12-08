### dialog

对话框用于确认操作、编辑表单等需要中断当前流程的场景，使用 `vg-dialog`。

#### 示例

```html
<div class="vg-dialog dialog-size-md">
  <div class="vg-dialog-box">
    <div class="vg-dialog-header">
      <span>删除确认</span>
      <i class="vg-icon icon-close" aria-label="关闭"></i>
    </div>
    <div class="vg-dialog-body">
      删除后不可恢复，确定继续吗？
    </div>
    <div class="vg-dialog-footer">
      <button class="vg-btn">取消</button>
      <button class="vg-btn btn-type-error">删除</button>
    </div>
  </div>
</div>
```

#### 尺寸

| 类名 | 说明 |
| --- | --- |
| `dialog-size-auto` | 按内容自适应 |
| `dialog-size-md` | 默认中等宽度 |
| `dialog-size-lg` | 表单类对话框 |
| `dialog-size-xl` | 大表格、预览类 |
| `dialog-size-max` | 接近全屏 |

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-dialog` | 遮罩层（固定定位） |
| `vg-dialog-box` | 对话框主体 |
| `vg-dialog-header` / `-body` / `-footer` | 头、内容、底部操作区 |
| `vg-dialog-window` | 内容滚动容器 |
| `notpadding` | 去掉内容区内边距（如内嵌表格） |

#### 大屏适配

`dialog-width-auto` 用于大屏项目，宽度按内容自适应；普通页面用 `dialog-size-*` 控制。

#### 使用建议

- 同一屏只打开一个对话框，避免覆盖图层叠
- 底部操作固定为「取消在左、主操作在右」，主操作不超过一个
- 危险操作的主按钮使用 `btn-type-error`，并在文案中重复后果
- 内容超过一屏时让 `vg-dialog-body` 内部滚动，头部与底部固定
- `Esc` 关闭、遮罩点击关闭要按业务风险决定，破坏性操作建议禁用遮罩关闭

#### 无障碍

- 遮罩设置 `role="dialog"` 与 `aria-modal="true"`
- 打开时焦点移入对话框，关闭后焦点回到触发元素
- 标题通过 `aria-labelledby` 关联，不要只用视觉标题
