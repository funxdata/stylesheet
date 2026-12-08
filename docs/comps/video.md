### video

视频播放器基于 video.js，使用 `vg-video` 统一控件外观与比例。

#### 示例

```text
<div class="vg-video video-js vjs-16-9">
  <video class="vjs-tech" controls>
    <source src="/media/demo.mp4" type="video/mp4" />
  </video>
</div>
```

#### 比例

| 类名 | 比例 |
| --- | --- |
| `vjs-fluid` | 按容器自适应 |
| `vjs-16-9` | 16:9 |
| `vjs-4-3` | 4:3 |

#### 状态

| 类名 / 状态 | 说明 |
| --- | --- |
| `vjs-paused` | 暂停态，显示大播放按钮 |
| `vjs-error` | 播放失败态 |
| `vjs-loading-spinner` | 缓冲中 |
| `vjs-control-bar` | 底部控件栏 |

#### 结构

- `vg-video`：容器，可加 `row` 与业务布局组合
- `.vjs-big-play-button`：中央播放按钮
- `.vjs-poster`：封面图
- `.vjs-time-control`：时间显示

#### 说明

- 容器需要固定比例，避免加载后布局跳动
- 封面图与视频第一帧保持一致的色调
- 自动播放必须静音（浏览器策略限制），并默认不自动播放
- 播放失败时展示错误文案与重试按钮

#### 无障碍

- 控件使用原生 `controls` 或 video.js 自带的无障碍支持
- 视频提供字幕轨道（`<track kind="captions">`）
- 静音、播放等按钮保留可读名称

#### 样式补充（2026-12）

- 视频列表与容器：`.vg-videos`、`.vg-videos-container`、`.vg-videos-cover`
- 控件：`.vjs-button`、`.vjs-play-progress`、`.vjs-progress-control`、`.vjs-mouse-display`、`.vjs-playback-rate`
- 状态：`vjs-paused`、`vjs-error`、`vjs-loading-spinner`
- 比例：`vjs-fluid` / `vjs-16-9` / `vjs-4-3`
