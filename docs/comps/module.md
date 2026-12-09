### module

模块容器用于承载带步骤按钮的业务区块，目前样式集中在 `vg-module-steps`。

#### 示例

```html
<div class="vg-module-steps">
  <ol class="vg-module-steps-list">
    <li class="vg-module-steps-item done">
      <span class="vg-module-steps-index">1</span>
      <span class="vg-module-steps-title">基本信息</span>
    </li>
    <li class="vg-module-steps-item current" aria-current="step">
      <span class="vg-module-steps-index">2</span>
      <span class="vg-module-steps-title">配置参数</span>
    </li>
    <li class="vg-module-steps-item">
      <span class="vg-module-steps-index">3</span>
      <span class="vg-module-steps-title">完成</span>
    </li>
  </ol>
  <div class="vg-module-steps-body">
    <!-- 步骤内容 -->
  </div>
  <div class="vg-module-steps-button">
    <div>
      <button class="vg-btn btn-size-sm" type="button">上一步</button>
      <button class="vg-btn btn-type-brand btn-size-sm" type="button">下一步</button>
    </div>
  </div>
</div>
```

#### 结构

| 类名 | 说明 |
| --- | --- |
| `vg-module-steps` | 模块容器 |
| `vg-module-steps-list` / `-item` | 步骤列表与步骤项 |
| `vg-module-steps-index` / `-title` | 步骤序号与标题 |
| `vg-module-steps-body` | 内容区，超出时内部滚动 |
| `vg-module-steps-button` | 步骤按钮区 |

步骤项状态使用 `done` / `current`，当前项同时输出 `aria-current="step"`。

#### 说明

- `vg-module-steps-button` 内的按钮会去掉 hover 背景与边框，避免和容器背景冲突
- 该组件样式很薄，主要负责布局与按钮样式重置，步骤逻辑由业务实现
- 多步骤流程建议配合 `steps` 指示器使用
- 按钮区固定在模块底部，内容区独立滚动

#### 相关

- 按钮：`/ele/buttons`
- 分页与步骤：`/comps/paginations`

#### 样式补充（2026-12）

- `vg-module-steps-content`：内容区，超出时内部滚动
- `vg-module-steps-button`：底部按钮区（右对齐、上边框、按钮 hover 重置）
