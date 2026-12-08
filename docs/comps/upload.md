### upload

上传用于选择与预览图片、附件，图片上传使用 `vg-upload-image`。

#### 示例

```html
<div class="vg-upload-image">
  <div class="img">
    <img src="/assets/logo.png" alt="已上传图片" />
  </div>
</div>
```

#### 状态与操作

| 类名 | 说明 |
| --- | --- |
| `vg-upload-image` | 图片上传容器 |
| `.img` | 图片预览区 |
| `.del` | 删除操作 |
| `.view` | 查看操作 |
| `.up` | 上传遮罩（悬停时出现） |
| `set-avatar` | 头像上传模式 |

#### 示例：带悬停操作

```html
<div class="vg-upload-image set-avatar">
  <div class="img">
    <img src="/assets/logo.png" alt="头像" />
  </div>
  <div class="del">删除</div>
  <div class="view">查看</div>
</div>
```

#### 说明

- 上传前校验类型与大小，并在界面上说明限制
- 上传中显示进度，失败时保留重试入口
- 多图上传保持等宽缩略图，拖拽排序由业务实现
- 头像模式裁切为正方形，避免拉伸

#### 无障碍

- 使用原生 `<input type="file">` 承载选择，样式隐藏但保留可聚焦性
- 上传按钮提供可读名称，拖拽区域同时支持点击选择
- 上传成功的图片需要 `alt`，装饰图用 `alt=""`
