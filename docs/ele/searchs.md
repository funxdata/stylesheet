### searchs

搜索框用于列表筛选与全局搜索，使用 `vg-searchs`，内部放图标与原生输入框。

#### 示例

```html
<label class="vg-searchs searchs-size-md">
  <i class="search-icons icon-search" aria-hidden="true"></i>
  <input type="search" placeholder="搜索名称" />
</label>
```

#### 尺寸

| 类名 | 高度 | 说明 |
| --- | --- | --- |
| `searchs-size-xs` | 1.5rem | 表格内紧凑搜索 |
| `searchs-size-sm` | 1.75rem | 工具条 |
| `searchs-size-md` | 2rem | 默认 |
| `searchs-size-xxl` | 3rem | 页面级搜索、移动端 |

`searchs-size-lg` / `searchs-size-xl` 目前继承默认高度，按需再扩展。

#### 块级

```html
<label class="vg-searchs searchs-size-md searchs-block">
  <i class="search-icons icon-search" aria-hidden="true"></i>
  <input type="search" placeholder="占满整行" />
</label>
```

- `searchs-block` 让搜索框占满父容器宽度，内部输入框自适应

#### 状态

- 默认边框为 `--border-color-200`
- `:hover` 与 `:focus-within` 时边框变为品牌色
- 图标颜色 `--color-gray-400`，占位文案同色

#### 说明

- 输入框使用原生 `input`，键盘与移动端输入法行为由浏览器保证
- 搜索图标放在输入框左侧，避免与清除按钮位置冲突
- 实时搜索需要防抖（200–300ms），并在空结果时给出提示
- 全局搜索建议同时提供快捷键提示（如 `/` 聚焦）
