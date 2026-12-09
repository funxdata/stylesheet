### frame-manager

后台管理框架：外层容器 + 步骤条 + 内容区，步骤条复用 `vg-module-steps`。

#### 示例

```html
<div class="vg-frame-manager">
  <div class="vg-module-steps">
    <ol class="vg-module-steps-list">
      <li class="vg-module-steps-item current" aria-current="step">
        <span class="vg-module-steps-index">1</span>
        <span class="vg-module-steps-title">选择模板</span>
      </li>
    </ol>
  </div>
  <div class="vg-frame-manager-body">
    <!-- 框架内容 -->
  </div>
</div>
```

#### 说明

| 项 | 内容 |
| --- | --- |
| 样式文件 | `styles/components/frame-manager.scss` |
| 现有规则 | `.vg-frame-manager` + `-body` + `-footer` |
| 状态 | 已完成，步骤条复用 `vg-module-steps` |

#### 使用建议

- 后台管理布局优先复用 `vg-asides` + `vg-mains` + `vg-headers` 组合，不要依赖本文件
- 需要新的管理框架样式时，在本文件补充规则并同步文档
- 若长期不使用，建议删除空规则，避免误导

#### 相关

- 页面骨架：`/comps/aside`、`/comps/main`、`/comps/header`
- 后台主内容：`/comps/main`

#### 样式补充（2026-12）

- `vg-frame-manager`：外层容器，`header` / `body` / `footer` 三段式
- `vg-frame-manager-body`：内部滚动区（自带滚动条样式）
- `vg-frame-manager-footer`：底部操作区（右对齐、上边框）
- 步骤条继续复用 `vg-module-steps`，避免两套实现
