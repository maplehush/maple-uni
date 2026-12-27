---
title: Image 图片
description: "`m-image` 提供裁剪、加载与失败占位，以及可选的原生图片预览。"
component: image
---

# Image 图片

`m-image` 提供裁剪、加载与失败占位，以及可选的原生图片预览。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础与圆角

radius 设置圆角，round 为 true 时使用 50% 圆角，正方形宽高形成圆图。

<DemoCard scene-id="image-basic" title="基础与圆角">

```vue
<template>
  <m-image src="/static/demo/landscape.jpg" width="100%" height="240rpx" radius="16rpx" />
  <m-image src="/static/demo/portrait.jpg" width="160rpx" height="160rpx" round />
</template>
```

</DemoCard>

### 裁剪模式

aspectFill 覆盖裁剪，aspectFit 完整包含，widthFix 根据宽度自适应图片高度。

<DemoCard scene-id="image-mode" title="裁剪模式">

```vue
<template>
  <m-image src="/static/demo/landscape.jpg" mode="aspectFill" height="180rpx" />
  <m-image src="/static/demo/landscape.jpg" mode="aspectFit" height="180rpx" />
  <m-image src="/static/demo/landscape.jpg" mode="widthFix" height="auto" />
</template>
```

</DemoCard>

### 加载与失败

组件按真实 load/error 事件切换占位，没有 status 参数。手机中的状态切换是浏览器演示控制。

<DemoCard scene-id="image-status" title="加载与失败">

```vue
<template>
  <m-image src="/static/demo/landscape.jpg">
    <template #loading><text>加载中...</text></template>
    <template #error><text>图片加载失败</text></template>
  </m-image>
  <m-image src=""><template #error><text>暂无图片</text></template></m-image>
</template>
```

</DemoCard>

### 屏内预览

原生组件 preview=true，加载成功后点击调用 uni.previewImage。浏览器使用屏内预览层。

<DemoCard scene-id="image-preview" title="屏内预览">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const urls = ['/static/demo/album-1.jpg', '/static/demo/album-2.jpg', '/static/demo/album-3.jpg'];
</script>
<template>
  <view style="display: flex; flex-wrap: wrap; gap: 12rpx">
    <m-image v-for="src in urls" :key="src" :src="src" width="200rpx" height="200rpx" preview :preview-list="urls" />
  </view>
</template>
```

</DemoCard>

## API

### m-image Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| src | `string` | `''` | 图片路径 |
| mode | `MImageMode` | `'aspectFill'` | 原生图片裁剪模式，见下文枚举 |
| width | `string \| number` | `'100%'` | 宽度，数字单位 rpx |
| height | `string \| number` | `'240rpx'` | 高度，数字单位 rpx |
| radius | `string \| number` | `'16rpx'` | 圆角，数字单位 rpx |
| round | `boolean` | `false` | 使用 50% 圆角；正方形宽高形成圆图 |
| lazyLoad | `boolean` | `true` | 原生图片懒加载 |
| webp | `boolean` | `false` | 原生图片 webp 能力开关 |
| fadeShow | `boolean` | `true` | 加载成功后淡入 |
| showMenuByLongpress | `boolean` | `false` | 原生图片长按菜单 |
| preview | `boolean` | `false` | 加载成功后允许原生图片预览 |
| previewList | `string[]` | `[]` | Image 预览完整列表，空时仅当前 src |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-image Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| load | `(event: unknown) => void` | 原生图片加载成功 |
| error | `(event: unknown) => void` | 原生图片加载失败 |
| click | `(event: unknown) => void` | 点击时先发出事件，再按 preview 与已加载状态决定预览 |

### m-image Slots

| 插槽 | 说明 |
| --- | --- |
| loading | 替换默认微光加载占位 |
| error | 替换默认失败占位 |

### m-image Expose

无公开实例方法。

### MImageMode

支持 `scaleToFill`、`aspectFit`、`aspectFill`、`widthFix`、`heightFix`、`top`、`bottom`、`center`、`left`、`right`、`top left`、`top right`、`bottom left`、`bottom right`。浏览器演示聚焦 aspectFill / aspectFit / widthFix。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

图片路径需替换为业务资源。微信和支付宝的预览调用 uni.previewImage；webp 与 showMenuByLongpress 是传给原生 image 的能力，具体表现需真机核对。浏览器使用 img/object-fit 近似常用模式及屏内预览，不模拟长按菜单。切页与手机重置会卸载预览层。
