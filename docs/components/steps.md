---
title: Steps 步骤条
description: "`m-steps` 与 `m-step-item` 提供水平、垂直步骤与错误状态。实际子组件名为 m-step-item。"
component: steps
---

# Steps 步骤条

`m-steps` 与 `m-step-item` 提供水平、垂直步骤与错误状态。实际子组件名为 m-step-item。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 水平步骤

通过 v-model:current 驱动步骤，也可开启 clickable 点击切换。

<DemoCard scene-id="steps-horizontal" title="水平步骤">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const current = ref(0);
</script>
<template>
  <m-steps v-model:current="current" clickable>
    <m-step-item title="提交" /><m-step-item title="处理" /><m-step-item title="完成" />
  </m-steps>
  <m-button :disabled="current <= 0" @click="current--">上一步</m-button>
  <m-button :disabled="current >= 2" @click="current++">下一步</m-button>
</template>
```

</DemoCard>

### 垂直步骤

direction 只控制排列方向。

<DemoCard scene-id="steps-vertical" title="垂直步骤">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const current = ref(0);
</script>
<template>
  <m-steps v-model:current="current" direction="vertical" clickable>
    <m-step-item title="提交" description="提交申请" />
    <m-step-item title="处理" description="正在处理" />
    <m-step-item title="完成" description="流程完成" />
  </m-steps>
  <m-button :disabled="current >= 2" @click="current++">下一步</m-button>
</template>
```

</DemoCard>

### 错误状态

父 status 控制当前步骤，子项 status 可显式覆盖。

<DemoCard scene-id="steps-status" title="错误状态">

```vue
<template>
  <m-steps :current="1" status="error">
    <m-step-item title="提交" /><m-step-item title="处理" /><m-step-item title="完成" />
  </m-steps>
</template>
```

</DemoCard>

## API

### m-steps Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| current | `number` | `0` | 当前步骤索引，从 0 开始，配合 v-model:current |
| direction | `'horizontal' \| 'vertical'` | `'horizontal'` | 方向 |
| theme | `'default' \| 'dot'` | `'default'` | 视觉主题 |
| status | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` | 当前步骤状态；其余步骤按索引自动推导 |
| clickable | `boolean` | `false` | 允许点击切换步骤 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-steps Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:current | `(index: number) => void` | clickable 时点击步骤更新 |
| change | `(index: number) => void` | clickable 时点击步骤 |

### m-steps Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-step-item 子项 |

### m-steps Expose

无公开实例方法。

### m-step-item Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| index | `number` | `-1` | 显式步骤索引；-1 按注册顺序确定 |
| title | `string` | `''` | 标题文案 |
| description | `string` | `''` | 描述文案 |
| status | `'wait' \| 'process' \| 'finish' \| 'error'` | `undefined` | 显式覆盖此步骤状态 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-step-item Events

无。

### m-step-item Slots

| 插槽 | 说明 |
| --- | --- |
| default | 步骤描述后的自定义内容 |

### m-step-item Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

当前仓库未实现 m-step 标签，请使用 m-step-item。MStepStatus 为 wait / process / finish / error；MStepsTheme 为 default / dot。浏览器直接复用实际组件；更新 current 时，由父组件向子项提供状态。
