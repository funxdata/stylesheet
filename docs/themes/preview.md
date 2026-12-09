# 组合页面预览

本页把 HeaderDoc、AsideDoc、Doc 与 Footer 组合成一个完整页面，用于观察 light / dark
主题下的整体配色、间距与层级关系。切换右上角的「浅色 / 深色」即可对比。

## 操作区

<div class="row gap-12 mb-16 align-center">
  <button class="vg-btn btn-type-brand" type="button">主要操作</button>
  <button class="vg-btn" type="button">次要操作</button>
  <button class="vg-btn btn-text btn-type-brand" type="button">文字按钮</button>
</div>

## 表单

<div class="row pcol-16 gap-16 mb-16">
  <div class="vg-input input-size-md pcol-8">
    <input placeholder="输入名称" />
  </div>
  <div class="vg-input input-size-md pcol-8">
    <input placeholder="输入关键字" value="主题预览" />
  </div>
</div>

<div class="row pcol-16 gap-16">
  <div class="vg-textarea pcol-16">
    <textarea class="vg-textarea-value" rows="3" placeholder="输入描述"></textarea>
  </div>
</div>

## 排版与间距

普通正文使用 `--color-gray-800`，辅助说明使用 `--color-gray-500`；分隔线、表格边框与输入框边框分别来自
`--border-color-100` / `--border-color-200`。切换主题后这些变量会整体反转，不需要为每个组件单独写覆盖。

## 表格

| 项目 | 浅色主题 | 深色主题 |
| --- | --- | --- |
| 页面背景 | `--bg-white` | 反转为深色 |
| 正文文字 | `--color-gray-800` | 反转为浅色 |
| 边框 | `--border-color-200` | 使用暗色边框变量 |
| 品牌按钮 | 绿底白字 | 绿底白字，hover 轻微加深 |

## 说明

- 预览只组合展示页面骨架，不修改其它模块的文档页。
- 侧栏菜单、页头导航与页脚链接在预览中保持静态，不会触发路由跳转。
- 主题切换会同步到站点顶部开关，并在 `localStorage` 中记住选择。
