### open-folder

打开文件夹用于文件选择弹层，展示路径、文件列表与底部操作，使用 `vg-open-folder`。

#### 示例

```html
<div class="vg-open-folder-container">
  <div class="vg-open-folder">
    <div class="vg-open-folder-content">
      <div class="vg-open-folder-content-header">
        <div class="btn-group">
          <button class="vg-btn btn-size-sm" type="button">
            <i class="vg-icon icon-left" aria-hidden="true"></i>
          </button>
        </div>
        <div class="path">
          <ul class="vg-breadcrumbs">
            <li class="vg-breadcrumbs-li"><a href="#">全部文件</a></li>
            <li class="vg-breadcrumbs-li">项目资料</li>
          </ul>
        </div>
      </div>
      <div class="vg-open-folder-content-list">
        <!-- 文件列表 -->
      </div>
      <div class="vg-open-folder-content-footer">
        <button class="vg-btn">取消</button>
        <button class="vg-btn btn-type-brand">确定</button>
      </div>
    </div>
  </div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-open-folder-container` | 弹层遮罩 |
| `vg-open-folder` | 面板容器 |
| `vg-open-folder-content` | 面板内容（纵向布局） |
| `vg-open-folder-content-header` | 顶部：返回按钮 + 路径面包屑 |
| `.btn-group` | 返回 / 刷新等按钮组 |
| `.path` | 当前路径（复用 `vg-breadcrumbs`） |
| `vg-open-folder-content-list` | 文件列表区 |
| `vg-open-folder-content-footer` | 底部操作 |

#### 变体

`open-folder-type-design` 用于设计工具场景，布局更紧凑。

#### 说明

- 路径使用面包屑，支持点击任意层级跳转
- 返回按钮在没有上级目录时禁用（`disabled`）
- 文件列表与弹层高度匹配，超出时内部滚动
- 选中文件后底部"确定"才可用，避免空提交

#### 无障碍

- 弹层设置 `role="dialog"` 与 `aria-modal="true"`
- 面包屑当前层不带链接
- 文件项支持键盘聚焦与 `Enter` 选择

#### 样式补充（2026-12）

- `vg-open-folder-content-list`：文件列表滚动区
- `vg-open-folder-item`：文件项（`hover` / `select` / `disabled`）
- `vg-open-folder-empty`：空态提示
- `open-folder-type-design`：设计工具场景，面板更大（90% × 80%）
