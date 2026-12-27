---
title: Divider 分割线
description: "`m-divider` 提供水平与垂直分割，可配置虚线和文案对齐。"
component: divider
---

# Divider 分割线

`m-divider` 提供水平与垂直分割，可配置虚线和文案对齐。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 实线与虚线

`dashed` 单独控制线型。

<DemoCard scene-id="divider-basic" title="实线与虚线">

```vue
<template>
  <m-divider />
  <m-divider dashed />
</template>
```

</DemoCard>

### 文案对齐

使用 `align` 控制文案位置，不存在 `contentPosition` 参数。

<DemoCard scene-id="divider-content" title="文案对齐">

```vue
<template>
  <m-divider content="左侧" align="left" />
  <m-divider content="居中" align="center" />
  <m-divider content="右侧" align="right" />
</template>
```

</DemoCard>

### 垂直分割线

使用 `direction="vertical"`；不存在 `vertical` 布尔参数。

<DemoCard scene-id="divider-vertical" title="垂直分割线">

```vue
<template>
  <view>详情<m-divider direction="vertical" />评论<m-divider direction="vertical" dashed />分享</view>
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| direction | `'horizontal' \| 'vertical'` | `'horizontal'` | 分割方向 |
| content | `string` | `''` | 水平分割的文字，优先于默认插槽 |
| align | `'left' \| 'center' \| 'right'` | `'center'` | 水平文案对齐 |
| dashed | `boolean` | `false` | 使用虚线 |
| color | `string` | `''` | 线条颜色 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

无。

### Slots

| 插槽 | 说明 |
| --- | --- |
| default | 水平模式中 content 为空时的内容 |

### Expose

无公开实例方法。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，宿主布局与动画需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '用于文档交互预览，原生能力按下方说明模拟' }
]" />

垂直模式忽略文案与插槽；可覆写 `--m-divider-vertical-height` 与 `--m-divider-vertical-margin` 控制高度与间距。浏览器将样式表中的 rpx 按 2:1 转换为 px。
