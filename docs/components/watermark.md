---
title: Watermark 水印
description: "`m-watermark` 在局部容器或当前页面重复铺设主副文案，水印层不拦截点击。"
component: watermark
---

# Watermark 水印

`m-watermark` 在局部容器或当前页面重复铺设主副文案，水印层不拦截点击。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础水印

默认 content=Maple Uni，采用 CSS 网格平铺。

<DemoCard scene-id="watermark-basic" title="基础水印">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const result = ref('');
</script>
<template>
  <m-watermark content="Maple Uni" :columns="2" :rows="3">
    <view style="height: 380rpx">内部资料</view>
    <m-button @click="result = '水印不会拦截内容点击'">点击内容</m-button>
  </m-watermark>
  <m-text :text="result" />
</template>
```

</DemoCard>

### 多行文案

实际 API 用 content 与 subContent 组合两行，不支持 content 数组。

<DemoCard scene-id="watermark-multiline" title="多行文案">

```vue
<template>
  <m-watermark content="Maple Uni" sub-content="用户 10086" :columns="2" :rows="3">
    <view style="height: 380rpx">主副文案组合</view>
  </m-watermark>
</template>
```

</DemoCard>

### 旋转与透明度

rotate 为角度；opacity 控制水印层整体透明度。

<DemoCard scene-id="watermark-style" title="旋转与透明度">

```vue
<template>
  <m-watermark content="自定义水印" :rotate="-30" :opacity="0.2" :columns="2" :rows="3">
    <view style="height: 380rpx">自定义样式区域</view>
  </m-watermark>
</template>
```

</DemoCard>

## API

### m-watermark Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| content | `string` | `'Maple Uni'` | 主水印文案 |
| subContent | `string` | `''` | 副水印文案；不接受数组 |
| fullPage | `boolean` | `false` | 固定覆盖当前页面；默认只覆盖容器 |
| rotate | `number` | `-22` | 旋转角度，deg |
| opacity | `number` | `0.14` | 水印层透明度 |
| zIndex | `number` | `40` | 层级 |
| columns | `number` | `3` | 水印网格列数，最小 1 |
| rows | `number` | `6` | 水印行数 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-watermark Events

无。

### m-watermark Slots

| 插槽 | 说明 |
| --- | --- |
| default | 被水印覆盖的业务内容 |

### m-watermark Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

当前源码在微信、支付宝和浏览器均以 CSS 网格与文本平铺水印，没有离屏 Canvas 路径。浏览器直接复用真实组件；pointer-events:none 保证点击穿透。fullPage 默认 false，局部场景不会影响外部文档。
