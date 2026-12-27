---
title: Radio 单选框
description: "`m-radio-group` 管理选中值，`m-radio` 的 name 必填，无独立 v-model。"
component: radio
---

# Radio 单选框

`m-radio-group` 管理选中值，`m-radio` 的 name 必填，无独立 v-model。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 圆点单选

默认 dot 图标，重复点击当前项不取消。

<DemoCard scene-id="radio-basic" title="圆点单选">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref<string | number>('one');
</script>
<template>
  <m-radio-group v-model="value"><m-radio name="one" label="选项一" /><m-radio name="two" label="选项二" /></m-radio-group>
</template>
```

</DemoCard>

### 对勾图标

icon=check 默认方形，可显式 shape=circle 覆写。

<DemoCard scene-id="radio-icon" title="对勾图标">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref<string | number>('one');
</script>
<template>
  <m-radio-group v-model="value"><m-radio name="one" label="对勾一" icon="check" /><m-radio name="two" label="对勾二" icon="check" /></m-radio-group>
</template>
```

</DemoCard>

### 按钮组

父 optionType=button，buttonStyle=outline 或 solid。

<DemoCard scene-id="radio-button" title="按钮组">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref<string | number>('day');
</script>
<template>
  <m-radio-group v-model="value" option-type="button" button-style="solid" direction="horizontal">
    <m-radio name="day" label="日" /><m-radio name="week" label="周" /><m-radio name="month" label="月" />
  </m-radio-group>
</template>
```

</DemoCard>

### 禁用状态

父组 disabled 阻止组内选择。

<DemoCard scene-id="radio-disabled" title="禁用状态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref<string | number>('one');
</script>
<template>
  <m-radio-group v-model="value" disabled><m-radio name="one" label="已选禁用" /><m-radio name="two" label="未选禁用" /></m-radio-group>
</template>
```

</DemoCard>

## API

### m-radio Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| name | `MRadioValue` | `必填` | 组内值或表单字段名 |
| label | `string` | `''` | 标签文案 |
| icon | `'dot' \| 'check'` | `'dot'` | 单选图标 dot / check |
| shape | `'circle' \| 'square'` | `undefined` | 选框或搜索框形状 |
| disabled | `boolean` | `false` | 禁用交互 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-radio Events

无。

### m-radio Slots

| 插槽 | 说明 |
| --- | --- |
| default | 替换 label 文案 |

### m-radio Expose

无公开实例方法。

### m-radio-group Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `MRadioValue` | `''` | 受控值，配合 v-model |
| disabled | `boolean` | `false` | 禁用交互 |
| optionType | `MRadioOptionType` | `'default'` | default / button |
| buttonStyle | `MRadioButtonStyle` | `'outline'` | outline / solid |
| direction | `'vertical' \| 'horizontal'` | `'vertical'` | 排列方向 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-radio-group Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: MRadioValue) => void` | 更新双向绑定值 |
| change | `(value: MRadioValue) => void` | 值发生变化 |

### m-radio-group Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-radio 子项 |

### m-radio-group Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

MRadioValue 为 string | number，MRadioOptionType 为 default / button，MRadioButtonStyle 为 outline / solid。浏览器复用真实组件；change 由父组发出，子项没有独立事件。
