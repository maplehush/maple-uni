---
title: Skeleton 骨架屏
description: "`m-skeleton` 在加载期间展示占位，支持独立的显示开关、动效与场景预设。"
component: skeleton
---

# Skeleton 骨架屏

`m-skeleton` 在加载期间展示占位，支持独立的显示开关、动效与场景预设。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 显示开关

`loading=false` 时显示默认插槽。

<DemoCard scene-id="skeleton-basic" title="显示开关">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const loading = ref(true);
</script>
<template>
  <m-button @click="loading = !loading">切换显示</m-button>
  <m-skeleton :loading="loading"><view>数据已加载，显示业务内容</view></m-skeleton>
</template>
```

</DemoCard>

### 动效模式

`shimmer` 扫光、`pulse` 呼吸、`none` 静态分别切换。

<DemoCard scene-id="skeleton-animation" title="动效模式">

```vue
<template>
  <m-skeleton animation="shimmer" :row="2" />
  <m-skeleton animation="pulse" :row="2" />
  <m-skeleton animation="none" :row="2" />
</template>
```

</DemoCard>

### 内置场景预设

`preset` 独立控制 text / avatar-text / card / grid。

<DemoCard scene-id="skeleton-preset" title="内置场景预设">

```vue
<template>
  <m-skeleton preset="text" />
  <m-skeleton preset="avatar-text" />
  <m-skeleton preset="card" />
  <m-skeleton preset="grid" />
</template>
```

</DemoCard>

## API

### m-skeleton Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| loading | `boolean` | `true` | 是否显示骨架；false 时显示默认插槽 |
| preset | `'text' \| 'avatar-text' \| 'card' \| 'grid'` | `'text'` | 内置预设 |
| animation | `'shimmer' \| 'pulse' \| 'none'` | `'shimmer'` | 动效模式 |
| avatar | `boolean` | `false` | text 预设下开启头像 |
| title | `boolean` | `true` | 显示标题占位 |
| row | `number` | `3` | 文本行数 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-skeleton Events

无。

### m-skeleton Slots

| 插槽 | 说明 |
| --- | --- |
| default | loading 为 false 时的真实内容 |

### m-skeleton Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用真实骨架组件及其 CSS 动画，不请求网络数据。text 模式下 avatar 可启用头像图文，其他 preset 优先于 avatar。
