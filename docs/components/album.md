---
title: Album 相册
description: "`m-album` 支持单图、自动网格与超出数量遮罩，点击可预览完整图片集合。"
component: album
---

# Album 相册

`m-album` 支持单图、自动网格与超出数量遮罩，点击可预览完整图片集合。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 单图展示

默认单图宽 420rpx、高 300rpx；可按内容比例调整。

<DemoCard scene-id="album-single" title="单图展示">

```vue
<template>
  <m-album :urls="['/static/demo/album-1.jpg']" single-width="420rpx" single-height="300rpx" custom-style="max-width: 100%;" />
</template>
```

</DemoCard>

### 四图田字格

2 图和 4 图默认 2 列；其他多图默认 3 列，columns>0 时显式覆盖。

<DemoCard scene-id="album-grid" title="四图田字格">

```vue
<template>
  <m-album :urls="['/static/demo/album-1.jpg', '/static/demo/album-2.jpg', '/static/demo/album-3.jpg', '/static/demo/album-4.jpg']" />
</template>
```

</DemoCard>

### 超出数量

显示列表被 maxCount 截断，原生预览仍包含完整 urls。

<DemoCard scene-id="album-overflow" title="超出数量">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const urls = Array.from({ length: 7 }, (_, i) => `/static/demo/album-${i + 1}.jpg`);
</script>
<template>
  <m-album :urls="urls" :max-count="4" @click="({ index, url }) => console.log(index, url)" />
</template>
```

</DemoCard>

## API

### m-album Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| urls | `string[]` | `[]` | 完整图片路径数组 |
| maxCount | `number` | `9` | 最多显示图片数，超出显示 +N |
| columns | `number` | `0` | 列数，0 为自动布局 |
| gutter | `number` | `12` | 间距，单位 rpx |
| radius | `string \| number` | `'12rpx'` | 圆角，数字默认 rpx |
| singleWidth | `string \| number` | `'420rpx'` | 单图宽度，数字默认 rpx |
| singleHeight | `string \| number` | `'300rpx'` | 单图高度，数字默认 rpx |
| preview | `boolean` | `true` | 点击后调用 uni.previewImage |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-album Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(payload: { index: number; url: string }) => void` | 点击可见图片，preview=false 时也触发 |

### m-album Slots

无。

### m-album Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

示例中的 /static/demo 路径需替换为项目实际图片。文档演示使用仓库内的原创 SVG 样图，无外部图片请求。微信与支付宝点击后调用 uni.previewImage；浏览器使用手机屏内大图预览层，可翻页查看完整集合，Esc 或关闭按钮可退出，重置会清空预览。
