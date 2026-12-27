---
title: Layout 布局
description: "`m-row` 与 `m-col` 组合提供 24 列栅格、间距、偏移和弹性对齐。"
component: layout
---

# Layout 布局

`m-row` 与 `m-col` 组合提供 24 列栅格、间距、偏移和弹性对齐。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 24 栅格列宽

每行总列数为 24；`span` 控制当前列占比。

<DemoCard scene-id="layout-basic" title="24 栅格列宽">

```vue
<template>
  <m-row><m-col :span="12">12</m-col><m-col :span="12">12</m-col></m-row>
  <m-row><m-col :span="8">8</m-col><m-col :span="8">8</m-col><m-col :span="8">8</m-col></m-row>
</template>
```

</DemoCard>

### 列间距

`gutter` 单位为 rpx，由 Row 提供给直接关联的 Col。

<DemoCard scene-id="layout-gutter" title="列间距">

```vue
<template>
  <m-row :gutter="16">
    <m-col :span="8"><view>第一列</view></m-col>
    <m-col :span="8"><view>第二列</view></m-col>
    <m-col :span="8"><view>第三列</view></m-col>
  </m-row>
</template>
```

</DemoCard>

### 列偏移

`offset` 按 24 列的比例添加左外边距。

<DemoCard scene-id="layout-offset" title="列偏移">

```vue
<template>
  <m-row><m-col :span="8" :offset="8">偏移 8 列</m-col></m-row>
</template>
```

</DemoCard>

### 弹性对齐

分别设置水平 `justify` 与垂直 `align`，浏览器控件可以切换对齐方式。

<DemoCard scene-id="layout-align" title="弹性对齐">

```vue
<template>
  <m-row justify="space-between" align="center">
    <m-col :span="6"><view style="height: 60rpx">短列</view></m-col>
    <m-col :span="6"><view style="height: 120rpx">高列</view></m-col>
  </m-row>
</template>
```

</DemoCard>

## API

### m-row Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| gutter | `number` | `0` | 列间距，单位 rpx |
| justify | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around'` | `'start'` | 水平对齐 |
| align | `'top' \| 'center' \| 'bottom'` | `'top'` | 垂直对齐 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-col Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| span | `number` | `24` | 列宽，限制到 0–24 |
| offset | `number` | `0` | 左偏移，大于 0 时生效，最大 24 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

| 组件 | 事件 | 参数签名 | 说明 |
| --- | --- | --- | --- |
| m-row | 无 | — | 容器不发出事件 |
| m-col | click | `(event: unknown) => void` | 点击列时触发 |

### Slots

两个组件均提供 `default` 插槽。Row 内放置 Col；Col 内放置业务内容。

### Expose

两个组件均无公开实例方法。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，宿主布局与动画需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '用于文档交互预览，原生能力按下方说明模拟' }
]" />

Row 使用可换行 Flex，Col 宽度按百分比计算。`gutter` 使用负外边距与列内边距，外层应预留空间。浏览器演示将运行时生成的 rpx 间距按 2:1 换算为 px；小程序继续使用原生 rpx。
