### textarea

多行文本输入使用 `vg-textarea`，可带字数统计与错误提示。

#### 示例

```html
<div class="vg-textarea">
  <textarea class="vg-textarea-value" rows="3" placeholder="请输入描述"></textarea>
</div>
```

#### 带字数统计

```html
<div class="vg-textarea">
  <textarea class="vg-textarea-value" rows="4" maxlength="200" placeholder="最多 200 字"></textarea>
  <span class="vg-textarea-numbers">0 / 200</span>
</div>
```

#### 状态

```html
<!-- 错误提示 -->
<div class="vg-textarea error-tip">
  <textarea class="vg-textarea-value">内容过长</textarea>
  <span class="vg-textarea-numbers">已超出 12 字</span>
</div>

<!-- 显示边框 -->
<div class="vg-textarea textarea-border-show">
  <textarea class="vg-textarea-value" placeholder="带边框"></textarea>
</div>
```

#### 尺寸

| 类名 | 说明 |
| --- | --- |
| `vg-textarea` | 默认（字号 13px，行高 1.5） |
| `textarea-size-lg` | 大尺寸，用于长文本编辑 |

#### 类名

- `vg-textarea`：容器
- `vg-textarea-value`：文本域本体
- `vg-textarea-numbers`：字数统计
- `error-tip`：错误状态（边框与统计文字变红）
- `textarea-border-show`：强制显示边框

#### 说明

- 容器默认浅灰底色 + 透明边框，`:hover` / `:focus-within` 时边框变品牌色
- 字数统计放在右下角，超出限制时给出明确文案而不是只变颜色
- 需要自动增高时由业务监听内容行数，不要写死 `rows`
- 长文本编辑建议提供全屏或弹窗编辑入口
