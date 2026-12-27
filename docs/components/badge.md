---
title: Badge 徽标
description: "`m-badge` 支持数字、文字与小红点；默认插槽非空时定位为角标。"
component: badge
---

# Badge 徽标

`m-badge` 支持数字、文字与小红点；默认插槽非空时定位为角标。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 小红点

dot 优先于 count，不显示数字文案。

<DemoCard scene-id="badge-dot" title="小红点">

```vue
<template>
  <m-badge dot><m-icon name="message-circle" size="48rpx" /></m-badge>
</template>
```

</DemoCard>

### 数字角标

数字 0 默认隐藏，showZero=true 可显示。

<DemoCard scene-id="badge-count" title="数字角标">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const count = ref(6);
const showZero = ref(false);
</script>
<template>
  <m-badge :count="count" :show-zero="showZero"><m-icon name="bell" size="48rpx" /></m-badge>
  <m-button @click="count++">+1</m-button>
  <m-button @click="count = 0">清零</m-button>
  <m-switch v-model="showZero" />
</template>
```

</DemoCard>

### 封顶数字

实际参数叫 maxCount，超过 99 的 number 显示 99+。

<DemoCard scene-id="badge-max" title="封顶数字">

```vue
<template>
  <m-badge :count="120" :max-count="99"><m-icon name="message-circle" size="48rpx" /></m-badge>
</template>
```

</DemoCard>

### 独立徽标

不传默认插槽时按普通行内徽标展示。

<DemoCard scene-id="badge-standalone" title="独立徽标">

```vue
<template>
  <m-badge :count="8" />
  <m-badge count="NEW" color="var(--m-primary-color)" />
  <m-badge dot />
</template>
```

</DemoCard>

## API

### m-badge Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| count | `number \| string` | `''` | 数字或文字，空字符串隐藏 |
| maxCount | `number` | `99` | 仅 number 类型封顶，默认 99 |
| dot | `boolean` | `false` | 小红点，优先于数字文案 |
| showZero | `boolean` | `false` | 数字 0 是否显示；字符串 0 不受此项影响 |
| color | `string` | `''` | 颜色覆盖 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-badge Events

无。

### m-badge Slots

| 插槽 | 说明 |
| --- | --- |
| default | 作为角标锚点的内容；留空为独立徽标 |

### m-badge Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用实际组件。封顶比较仅用于 number，字符串会原样显示；count="0" 作为字符串时不会被 showZero=false 隐藏。组件不提供 max 参数或独立点击事件。
