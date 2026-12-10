### model3d

3D 模型容器用于承载三维预览场景，使用 `vg-model3d`。

#### 示例

```html
<div class="vg-model3d" aria-label="产品模型">
  <img class="vg-model3d-poster" src="/assets/logo.png" alt="模型封面" />
</div>
```

加载中与降级状态由业务按需插入 `.vg-model3d-loading` / `.vg-model3d-fallback`，两者会覆盖在封面上方。

#### 类名

| 类名 | 说明 |
| --- | --- |
| `vg-model3d` | 3D 预览容器 |
| `vg-model3d-canvas` | 画布区域 |
| `vg-model3d-poster` | 加载前封面图 |
| `vg-model3d-loading` | 加载态 |
| `vg-model3d-fallback` | 降级占位 |

#### 说明

- 样式只提供容器（定位与尺寸），三维场景、相机、材质由业务代码负责
- 容器需要明确的宽高，避免画布尺寸为 0
- 画布随容器尺寸变化时调用渲染器的 `resize`
- 加载模型期间给出加载态，失败时展示占位与重试

#### 性能与无障碍

- 同一页面只保留一个活跃的 3D 场景，切换时销毁旧渲染器
- 提供静态截图作为降级方案，兼容不支持 WebGL 的环境
- 容器加 `role="img"` 与描述性 `aria-label`

#### 样式补充（2026-12）

- 容器默认 `aspect-ratio: 16 / 9`，圆角 `0.5rem`、浅色底
- `vg-model3d-canvas`：画布区域（100% 填充）
- `vg-model3d-loading` / `vg-model3d-fallback`：加载与降级占位
