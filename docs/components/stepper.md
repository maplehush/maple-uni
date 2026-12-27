---
title: Stepper 步进器
description: "`m-stepper` 通过 min/max/step 控制数值，没有 variant 参数。"
component: stepper
---

# Stepper 步进器

`m-stepper` 通过 min/max/step 控制数值，没有 variant 参数。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础步进

默认值 1，最小 0、最大 999。

<DemoCard scene-id="stepper-basic" title="基础步进">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(1);
</script>
<template>
  <m-stepper v-model="value" />
</template>
```

</DemoCard>

### 边界与步长

达到边界后对应按钮不可继续操作。

<DemoCard scene-id="stepper-limit" title="边界与步长">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(2);
</script>
<template>
  <m-stepper v-model="value" :min="2" :max="10" :step="2" />
</template>
```

</DemoCard>

### 输入方式

以 disableInput 演示仅按钮输入，当前不提供视觉 variant。

<DemoCard scene-id="stepper-variant" title="输入方式">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(3);
</script>
<template>
  <m-stepper v-model="value" disable-input />
</template>
```

</DemoCard>

### 禁用状态

禁用整个控件。

<DemoCard scene-id="stepper-disabled" title="禁用状态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(2);
</script>
<template>
  <m-stepper v-model="value" disabled />
</template>
```

</DemoCard>

## API

### m-stepper Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `number` | `1` | 受控值，配合 v-model |
| min | `number` | `0` | 最小值 |
| max | `number` | `999` | 最大值或组内最多勾选数，见各场景 |
| step | `number` | `1` | 步长 |
| disabled | `boolean` | `false` | 禁用交互 |
| disableInput | `boolean` | `false` | 禁止直接输入，仍可点击增减 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-stepper Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: number) => void` | 更新双向绑定值 |
| change | `(value: number) => void` | 值发生变化 |

### m-stepper Slots

无。

### m-stepper Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器使用 HTML 数字输入与按钮适配，原生组件在输入框 blur 时提交、限制数值并保留最多三位小数。
