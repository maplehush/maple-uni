---
title: Rate 评分
description: "`m-rate` 支持整星、半星与只读展示。"
component: rate
---

# Rate 评分

`m-rate` 支持整星、半星与只读展示。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础评分

点击星星更新评分。

<DemoCard scene-id="rate-basic" title="基础评分">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(3);
</script>
<template>
  <m-rate v-model="value" />
</template>
```

</DemoCard>

### 半星点选

allowHalf 开启后，点击星星左半区选择半星。

<DemoCard scene-id="rate-half" title="半星点选">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref(2.5);
</script>
<template>
  <m-rate v-model="value" allow-half />
</template>
```

</DemoCard>

### 只读评分

readonly 保留展示并阻止更新。

<DemoCard scene-id="rate-readonly" title="只读评分">

```vue
<template>
  <m-rate :model-value="4" readonly />
</template>
```

</DemoCard>

## API

### m-rate Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `number` | `0` | 受控值，配合 v-model |
| count | `number` | `5` | 星星数量 |
| allowHalf | `boolean` | `false` | 允许点击左半区选择半星 |
| readonly | `boolean` | `false` | 只读 |
| disabled | `boolean` | `false` | 禁用交互 |
| size | `string \| number` | `'42rpx'` | 图标尺寸，数字默认 rpx |
| activeColor | `string` | `'#f59e0b'` | 选中颜色 |
| voidColor | `string` | `'#d4d4d8'` | 未选中颜色 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-rate Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: number) => void` | 更新双向绑定值 |
| change | `(value: number) => void` | 值发生变化 |

### m-rate Slots

无。

### m-rate Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用组件和半星点击区，示例将运行时图标尺寸设为 px。readonly 与 disabled 都会拦截评分更新。
