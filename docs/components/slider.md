---
title: Slider 滑块
description: "`m-slider` 支持步长、数值与悬浮气泡，气泡绝对定位不推动轨道。"
component: slider
---

# Slider 滑块

`m-slider` 支持步长、数值与悬浮气泡，气泡绝对定位不推动轨道。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础滑块

modelValue 为数值。

<DemoCard scene-id="slider-basic" title="基础滑块">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(30);
</script>
<template>
  <m-slider v-model="value" show-value />
</template>
```

</DemoCard>

### 步长

以最小值为基准按 step 取整。

<DemoCard scene-id="slider-step" title="步长">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(40);
</script>
<template>
  <m-slider v-model="value" :step="10" show-value />
</template>
```

</DemoCard>

### 悬浮气泡

tooltip 支持 always / dragging / never，默认 dragging。

<DemoCard scene-id="slider-tooltip" title="悬浮气泡">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(65);
</script>
<template>
  <m-slider v-model="value" tooltip="always" />
</template>
```

</DemoCard>

### 禁用状态

禁用后不响应拖拽和点击。

<DemoCard scene-id="slider-disabled" title="禁用状态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(40);
</script>
<template>
  <m-slider v-model="value" disabled />
</template>
```

</DemoCard>

## API

### m-slider Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `number` | `0` | 受控值，配合 v-model |
| min | `number` | `0` | 最小值 |
| max | `number` | `100` | 最大值或组内最多勾选数，见各场景 |
| step | `number` | `1` | 步长 |
| disabled | `boolean` | `false` | 禁用交互 |
| showValue | `boolean` | `false` | 显示当前数值 |
| tooltip | `MSliderTooltipMode` | `'dragging'` | always / dragging / never |
| tooltipArrow | `boolean` | `true` | 显示气泡小箭头 |
| activeColor | `string` | `''` | 选中颜色 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-slider Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: number) => void` | 更新双向绑定值 |
| change | `(value: number) => void` | 值发生变化 |

### m-slider Slots

无。

### m-slider Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

原生通过节点测量与触摸事件计算数值。浏览器使用 range 输入与绝对定位气泡，聚焦或拖动时显示反馈；显隐不改变轨道高度。MSliderTooltipMode 为 always / dragging / never。
