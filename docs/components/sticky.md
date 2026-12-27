---
title: Sticky 吸顶
description: "`m-sticky` 提供吸顶占位、顶部偏移与固定状态通知。"
component: sticky
---

# Sticky 吸顶

`m-sticky` 提供吸顶占位、顶部偏移与固定状态通知。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础吸顶

小程序组件观察页面视口；手机演示改用 260px 局部滚动区内的 CSS sticky。

<DemoCard scene-id="sticky-basic" title="基础吸顶">

```vue
<template>
  <m-sticky @change="({ isFixed }) => console.log(isFixed)">
    <view>吸顶内容</view>
  </m-sticky>
  <view v-for="i in 12" :key="i" style="height: 96rpx">列表项目 {{ i }}</view>
</template>
```

</DemoCard>

### 顶部偏移

offsetTop 为 px；useNavbarOffset 可额外叠加系统导航栏高度。

<DemoCard scene-id="sticky-offset" title="顶部偏移">

```vue
<template>
  <m-sticky :offset-top="16"><view>偏移 16px 的吸顶内容</view></m-sticky>
</template>
```

</DemoCard>

## API

### m-sticky Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| offsetTop | `number` | `0` | 吸顶偏移，px |
| useNavbarOffset | `boolean` | `false` | 叠加导航栏高度 |
| zIndex | `number` | `80` | 层级 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-sticky Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| change | `(payload: { isFixed: boolean }) => void` | 吸顶状态变化 |

### m-sticky Slots

| 插槽 | 说明 |
| --- | --- |
| default | 作用域参数 { isFixed: boolean } |

### m-sticky Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

原生实现依赖 uni.createIntersectionObserver 与节点测量，默认观察页面视口。浏览器演示是局部滚动适配，不能据此假设原生组件自动支持任意嵌套 scroll-view。每个演示区各自滚动，实时显示是否吸顶，不滚动正文。
