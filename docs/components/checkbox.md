---
title: Checkbox 多选框
description: "`m-checkbox` 支持独立布尔值；`m-checkbox-group` 通过 name 管理数组。"
component: checkbox
---

# Checkbox 多选框

`m-checkbox` 支持独立布尔值；`m-checkbox-group` 通过 name 管理数组。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础勾选

v-model 为 boolean；也支持未受控 defaultChecked。

<DemoCard scene-id="checkbox-basic" title="基础勾选">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const checked = ref(false);
</script>
<template>
  <m-checkbox v-model="checked" label="同意协议" />
</template>
```

</DemoCard>

### 勾选形状

square / round 两项各自可勾选与取消，统一使用矢量对勾。

<DemoCard scene-id="checkbox-shape" title="勾选形状">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const square = ref(true);
const round = ref(true);
</script>
<template>
  <m-checkbox v-model="square" shape="square" label="方形勾选" />
  <m-checkbox v-model="round" shape="round" label="圆形勾选" />
</template>
```

</DemoCard>

### 禁用状态

禁用不会改变选中状态。

<DemoCard scene-id="checkbox-disabled" title="禁用状态">

```vue
<template>
  <m-checkbox :model-value="false" label="未选禁用" disabled />
  <m-checkbox :model-value="true" label="已选禁用" disabled />
</template>
```

</DemoCard>

### 多选组

max=2 最多选择两项，0 不限制。

<DemoCard scene-id="checkbox-group" title="多选组">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const values = ref<Array<string | number>>(['vue']);
</script>
<template>
  <m-checkbox-group v-model="values" :max="2">
    <m-checkbox name="vue" label="Vue" /><m-checkbox name="uni" label="Uni" /><m-checkbox name="ts" label="TypeScript" />
  </m-checkbox-group>
</template>
```

</DemoCard>

## API

### m-checkbox Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `boolean` | `undefined` | 受控值，配合 v-model |
| defaultChecked | `boolean` | `false` | 未受控时的初始勾选状态 |
| name | `MCheckboxValue` | `''` | 组内值或表单字段名 |
| label | `string` | `''` | 标签文案 |
| shape | `'square' \| 'round'` | `'square'` | 选框或搜索框形状 |
| disabled | `boolean` | `false` | 禁用交互 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-checkbox Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: boolean) => void` | 更新双向绑定值 |
| change | `(value: boolean) => void` | 值发生变化 |

### m-checkbox Slots

| 插槽 | 说明 |
| --- | --- |
| default | label 为空时的自定义标签 |

### m-checkbox Expose

无公开实例方法。

### m-checkbox-group Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `MCheckboxValue[]` | `[]` | 受控值，配合 v-model |
| disabled | `boolean` | `false` | 禁用交互 |
| max | `number` | `0` | 最大值或组内最多勾选数，见各场景 |
| direction | `'vertical' \| 'horizontal'` | `'vertical'` | 排列方向 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-checkbox-group Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: MCheckboxValue[]) => void` | 更新双向绑定值 |
| change | `(value: MCheckboxValue[]) => void` | 值发生变化 |

### m-checkbox-group Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-checkbox 子项 |

### m-checkbox-group Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

MCheckboxValue 为 string | number。浏览器直接复用真实组件，组内 name 管理选中数组，子项无需再传独立 v-model；组 disabled 与子 disabled 均可阻止交互。
