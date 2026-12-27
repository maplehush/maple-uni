---
title: Progress 进度条
description: "`m-progress` 提供线形和纯 CSS 双半圆进度，支持语义状态与实时百分比。"
component: progress
---

# Progress 进度条

`m-progress` 提供线形和纯 CSS 双半圆进度，支持语义状态与实时百分比。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 线形进度条

percentage 限制到 0–100 并四舍五入。增减操作与环形示例共享百分比。

<DemoCard scene-id="progress-line" title="线形进度条">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const percent = ref(65);
function step(delta: number) { percent.value = Math.min(100, Math.max(0, percent.value + delta)); }
</script>
<template>
  <m-progress :percentage="percent" />
  <m-button @click="step(-10)">-10%</m-button>
  <m-button @click="percent = 65">重置</m-button>
  <m-button @click="step(10)">+10%</m-button>
</template>
```

</DemoCard>

### 语义状态

normal / success / warning / danger 分别展示主色与语义色。

<DemoCard scene-id="progress-status" title="语义状态">

```vue
<template>
  <m-progress :percentage="50" status="normal" />
  <m-progress :percentage="100" status="success" />
  <m-progress :percentage="75" status="warning" />
  <m-progress :percentage="30" status="danger" />
</template>
```

</DemoCard>

### 环形进度条

type=circle，size 控制直径，strokeWidth 控制线宽；两半圆按跨越 50% 的方向安排过渡。

<DemoCard scene-id="progress-circle" title="环形进度条">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const percent = ref(65);
function step(delta: number) { percent.value = Math.min(100, Math.max(0, percent.value + delta)); }
</script>
<template>
  <m-progress :percentage="percent" type="circle" size="124rpx" stroke-width="10rpx" />
  <m-progress :percentage="100" type="circle" status="success" size="124rpx" stroke-width="10rpx" />
  <m-progress :percentage="32" type="circle" status="danger" size="124rpx" stroke-width="10rpx" />
  <m-button @click="step(-10)">-10%</m-button>
  <m-button @click="step(10)">+10%</m-button>
</template>
```

</DemoCard>

## API

### m-progress Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| percentage | `number` | `0` | 百分比，四舍五入并限制为 0–100 |
| type | `MProgressType` | `'line'` | line / circle |
| status | `MProgressStatus` | `'normal'` | normal / success / warning / danger |
| size | `string \| number` | `'180rpx'` | 环形直径，数字单位 rpx |
| strokeWidth | `string \| number` | `'14rpx'` | 线宽，数字单位 rpx |
| color | `string` | `''` | 颜色覆盖 |
| showText | `boolean` | `true` | 显示百分比；圆环可由默认插槽覆盖 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-progress Events

无。

### m-progress Slots

| 插槽 | 说明 |
| --- | --- |
| default | 仅环形中覆盖中心文案；线形不使用此槽 |

### m-progress Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用真实进度组件及双半圆过渡，演示显式传 px 以转换运行时尺寸。color 优先覆盖 status 对应颜色；showText=false 可关闭百分比，但环形默认插槽仍可显示。组件不发出事件，也不负责执行任务。
