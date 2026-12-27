---
title: Picker 选择器
description: "`m-picker` 接受单列或多列数据，确认时返回 values 与 options。"
component: picker
---

# Picker 选择器

`m-picker` 接受单列或多列数据，确认时返回 values 与 options。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 单列选择

columns 为 MPickerOption[]，modelValue 仍为数组。

<DemoCard scene-id="picker-basic" title="单列选择">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref<Array<string | number>>([]);
const columns = [{ label: '杭州', value: 'hz' }, { label: '上海', value: 'sh' }];
</script>
<template>
  <m-button @click="show = true">选择城市</m-button>
  <m-picker v-model="value" v-model:show="show" :columns="columns" />
</template>
```

</DemoCard>

### 多列选择

columns 为二维数组，各列独立。

<DemoCard scene-id="picker-multi" title="多列选择">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref<Array<string | number>>([]);
const columns = [[{ label: '杭州', value: 'hz' }, { label: '上海', value: 'sh' }], [{ label: '上午', value: 'am' }, { label: '下午', value: 'pm' }]];
</script>
<template>
  <m-button @click="show = true">选择组合</m-button>
  <m-picker v-model="value" v-model:show="show" :columns="columns" />
</template>
```

</DemoCard>

### 禁用触发入口

Picker 与 MPickerOption 没有 disabled 参数，通过禁用触发入口实现。

<DemoCard scene-id="picker-disabled" title="禁用触发入口">

```vue
<template>
  <m-button disabled>禁用选择入口</m-button>
</template>
```

</DemoCard>

## API

### m-picker Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 弹层显隐，配合 v-model:show |
| modelValue | `Array<string \| number>` | `[]` | 受控值，配合 v-model |
| columns | `MPickerColumns` | `[]` | 单列或多列选择数据 |
| title | `string` | `'请选择'` | 弹层或字段标题 |
| cancelText | `string` | `'取消'` | 取消按钮文案 |
| confirmText | `string` | `'确认'` | 确认按钮文案 |
| closeOnOverlayClick | `boolean` | `true` | 允许点击遮罩关闭 |

### m-picker Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 更新弹层显隐 |
| update:modelValue | `(values: Array<string \| number>) => void` | 更新双向绑定值 |
| confirm | `(payload: { values: Array<string \| number>; options: MPickerOption[] }) => void` | 确认操作 |
| cancel | `() => void` | 取消选择或遮罩关闭 |

### m-picker Slots

无。

### m-picker Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

小程序使用原生 picker-view 滚轮；浏览器采用屏内可滚动选项列，不调用原生惯性滚轮。MPickerOption 只有 label:string 与 value:string|number；MPickerColumns 为一维或二维选项数组。
