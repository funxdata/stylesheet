### pickers

选择器用于日期、时间或预设值选择。基础输入外观复用 `vg-input`。

#### 示例

```html
<div class="vg-input input-size-md">
  <input type="date" value="2026-12-06" />
</div>
<div class="vg-input input-size-md">
  <input type="time" value="09:30" />
</div>
```

#### 日期范围

```html
<div class="row align-center pcol-16">
  <div class="vg-input input-size-md pcol-7">
    <input type="date" value="2026-12-01" />
  </div>
  <span class="pcol-1 text-center color-gray-500">至</span>
  <div class="vg-input input-size-md pcol-7">
    <input type="date" value="2026-12-31" />
  </div>
</div>
```

#### 预设值

```html
<div class="row">
  <button class="vg-btn btn-size-sm" type="button">今天</button>
  <button class="vg-btn btn-size-sm" type="button">最近 7 天</button>
  <button class="vg-btn btn-size-sm" type="button">最近 30 天</button>
</div>
```

- 预设值适合筛选工具条，减少手动选择
- 选中预设后，输入框仍需显示实际区间，便于复制和校验

#### 说明

- 输入框容器使用 `vg-input`
- 尺寸使用 `input-size-sm` / `md` / `lg`
- 弹层内容按业务选择器结构渲染
- 日期格式统一为 `YYYY-MM-DD`，时间统一为 `HH:mm`
- 清空按钮与"今天"这类快捷操作放在输入框右侧，不要遮挡文本

#### 注意

- 原生 `date` / `time` 的弹层样式由浏览器决定，跨浏览器观感不一致时再引入自定义面板
- 时区敏感场景（跨时区协作）需要在界面上标注时区
- 禁用状态沿用输入框的 `disabled`，不要只降低透明度
