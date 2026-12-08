### text input

文本输入用于单行文本，外层使用 `vg-input`，尺寸通过 `input-size-*` 控制。

#### 示例

```html
<div class="vg-input input-size-md">
  <input placeholder="请输入名称" />
</div>
<p class="text-left">左对齐文本</p>
<p class="text-right">右对齐文本</p>
```

#### 带标签与提示

```html
<label class="vg-label" for="name">名称</label>
<div class="vg-input input-size-md">
  <input id="name" placeholder="请输入名称" />
</div>
<p class="text-sm color-gray-500">最多 20 个字符</p>
```

#### 状态

```html
<!-- 带值 -->
<div class="vg-input input-size-md">
  <span class="vg-input-value">已填写的内容</span>
</div>

<!-- 禁用 -->
<div class="vg-input input-size-md disabled">
  <input disabled placeholder="不可编辑" />
</div>

<!-- 显示边框 -->
<div class="vg-input input-size-md input-border-show">
  <input placeholder="带边框" />
</div>
```

#### 常用类型

| 类型 | 用法 | 说明 |
| --- | --- | --- |
| 文本 | `type="text"` | 默认单行输入 |
| 密码 | `type="password"` | 配合显示/隐藏图标 |
| 数字 | `type="number"` | 需要范围限制时配合 `min` / `max` |
| 搜索 | `type="search"` | 浏览器会提供清除按钮 |

#### 类名

- `vg-input` / `vg-input-value`：输入框容器与值
- `input-size-*`：尺寸
- `input-border-show`：显示边框
- `text-left` / `text-right` / `text-center`：文本对齐

#### 无障碍

- 每个输入框都要有可读的 `label` 或 `aria-label`
- 校验失败时用 `aria-invalid` 标记，并在输入框下方给出文字说明
- 占位文案不能替代标签，它会在输入后消失
