### range

范围滑块用于连续数值选择。原生 `input[type=range]` 可以直接使用，
外层可加 `vg-input` 保持间距一致。

#### 示例

```html
<div class="vg-input input-size-md">
  <input type="range" min="0" max="100" value="60" />
</div>
```

#### 说明

- 轨道与滑块样式跟随浏览器和基础输入样式
- 需要显示当前值时，在右侧补充文本
