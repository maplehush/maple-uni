---
title: Segmented 分段器
description: "`m-segmented` 提供受控分段选择与滑块反馈，支持通栏和禁用。"
component: segmented
---

# Segmented 分段器

`m-segmented` 提供受控分段选择与滑块反馈，支持通栏和禁用。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础滑块

options 等分轨道，modelValue 控制选中项。

<DemoCard scene-id="segmented-basic" title="基础滑块">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('day');
const options = [{ label: '日', value: 'day' }, { label: '周', value: 'week' }, { label: '月', value: 'month' }];
</script>
<template>
  <m-segmented v-model="active" :options="options" :block="false" />
  <view>当前值：{{ active }}</view>
</template>
```

</DemoCard>

### 通栏排列

block 默认 true，此处结合 primary 滑块风格。

<DemoCard scene-id="segmented-block" title="通栏排列">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('week');
const options = [{ label: '日', value: 'day' }, { label: '周', value: 'week' }, { label: '月', value: 'month' }];
</script>
<template>
  <m-segmented v-model="active" :options="options" block variant="primary" />
  <view>当前值：{{ active }}</view>
</template>
```

</DemoCard>

### 禁用状态

支持整组与单选项禁用；禁用时不更新值。

<DemoCard scene-id="segmented-disabled" title="禁用状态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('day');
const options = [{ label: '日', value: 'day' }, { label: '周', value: 'week', disabled: true }, { label: '月', value: 'month' }];
</script>
<template>
  <m-segmented v-model="active" :options="options" disabled />
  <m-segmented v-model="active" :options="options" />
</template>
```

</DemoCard>

## API

### m-segmented Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number` | `''` | 当前选中值，配合 v-model |
| options | `MSegmentedOption[]` | `[]` | 选项数组 |
| size | `'small' \| 'medium' \| 'large'` | `'medium'` | 尺寸 |
| variant | `'card' \| 'primary'` | `'card'` | 视觉形态 |
| block | `boolean` | `true` | 通栏显示 |
| disabled | `boolean` | `false` | 禁用交互 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-segmented Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: MSegmentedValue) => void` | 可用且不同的选中值 |
| change | `(payload: { value: MSegmentedValue; option: MSegmentedOption }) => void` | 选中值变化 |

### m-segmented Slots

无。

### m-segmented Expose

无公开实例方法。

### MSegmentedOption

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| label | `string` | 必填，文案 |
| value | `string \| number` | 必填，选中值 |
| disabled | `boolean` | 可选，禁用当前项 |

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用实际组件。MSegmentedValue 为 string | number；variant 为 card / primary，size 为 small / medium / large。
