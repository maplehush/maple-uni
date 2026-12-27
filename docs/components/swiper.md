---
title: Swiper 轮播
description: "`m-swiper` 在小程序使用原生 swiper，浏览器以 CSS 位移和按钮模拟交互。"
component: swiper
---

# Swiper 轮播

`m-swiper` 在小程序使用原生 swiper，浏览器以 CSS 位移和按钮模拟交互。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础自动轮播

原生 autoplay 默认 true、interval 默认 4000ms；手机浏览器演示用 1200ms 便于观察。

<DemoCard scene-id="swiper-basic" title="基础自动轮播">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const list = ['/static/demo/album-1.jpg', '/static/demo/album-2.jpg', '/static/demo/album-3.jpg'];
const autoplay = ref(true);
const current = ref(0);
</script>
<template>
  <m-switch v-model="autoplay" />
  <m-swiper :list="list" :autoplay="autoplay" :current="current" @change="current = $event.current" />
  <m-text :text="`当前第 ${current + 1} 张`" />
</template>
```

</DemoCard>

### 指示器

原生支持 dots / fraction / none。手机中的 bars 为额外浏览器样式，不是原生 indicator 值。

<DemoCard scene-id="swiper-indicator" title="指示器">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const list = ['/static/demo/album-1.jpg', '/static/demo/album-2.jpg', '/static/demo/album-3.jpg'];
const indicator = ref<'dots' | 'fraction' | 'none'>('dots');
const options = [{ label: '圆点', value: 'dots' }, { label: '数字', value: 'fraction' }, { label: '隐藏', value: 'none' }];
</script>
<template>
  <m-segmented v-model="indicator" :options="options" />
  <m-swiper :list="list" :indicator="indicator" :autoplay="false" />
</template>
```

</DemoCard>

### 露边卡片

当前 m-swiper 没有 card/露边参数。浏览器通过相邻卡片缩放展示补充效果；下方原生代码仅演示内嵌圆角布局。

<DemoCard scene-id="swiper-card" title="露边卡片">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const list = ['/static/demo/album-1.jpg', '/static/demo/album-2.jpg', '/static/demo/album-3.jpg'];
</script>
<template>
  <view style="padding: 0 24rpx">
    <m-swiper :list="list" radius="24rpx" :autoplay="false" />
  </view>
</template>
```

</DemoCard>

## API

### m-swiper Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| list | `string[]` | `[]` | Swiper 图片路径数组 |
| current | `number` | `0` | 外部指定当前索引；组件内部切换通过 change 通知 |
| height | `string \| number` | `'320rpx'` | 高度，数字单位 rpx |
| radius | `string \| number` | `'20rpx'` | 圆角，数字单位 rpx |
| autoplay | `boolean` | `true` | 原生自动轮播 |
| interval | `number` | `4000` | 轮播间隔，ms |
| duration | `number` | `360` | 切换动画时长，ms |
| circular | `boolean` | `true` | 循环轮播 |
| indicator | `'dots' \| 'fraction' \| 'none'` | `'dots'` | dots / fraction / none |
| preview | `boolean` | `false` | 点击后调用原生图片预览 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-swiper Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| change | `(payload: { current: number }) => void` | 原生 swiper 切换当前项 |
| click | `(payload: { index: number; src: string }) => void` | 点击图片，随后 preview=true 时执行原生预览 |

### m-swiper Slots

无。

### m-swiper Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

小程序由原生 swiper 管理轮播与触摸切换。浏览器使用 CSS transform 与按钮模拟，自动轮播计时器在卸载、重置与页面隐藏时清理；页面恢复可继续。current 不是 v-model，使用 change 同步业务状态。图片路径替换为实际资源，预览与长按行为以小程序为准。
