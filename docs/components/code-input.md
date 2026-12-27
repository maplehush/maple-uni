---
title: CodeInput 验证码
description: "`m-code-input` 通过 length、gutter 与 mask 管理验证码格子，可关联自定义键盘。"
component: code-input
---

# CodeInput 验证码

`m-code-input` 通过 length、gutter 与 mask 管理验证码格子，可关联自定义键盘。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 验证码输入

useSystemKeyboard=false，focus 事件打开自定义键盘。

<DemoCard scene-id="code-input-basic" title="验证码输入">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
const show = ref(false);
function input(key: string) { value.value = (value.value + key).slice(0, 6); }
</script>
<template>
  <m-code-input v-model="value" :use-system-keyboard="false" @focus="show = true" />
  <m-keyboard v-model:show="show" @input="input" @delete="value = value.slice(0, -1)" />
</template>
```

</DemoCard>

### 掩码显示

mask=true 或自定义字符串可隐藏已输入内容。

<DemoCard scene-id="code-input-mask" title="掩码显示">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('123456');
</script>
<template>
  <m-code-input v-model="value" mask />
</template>
```

</DemoCard>

### 格数与间距

没有 size 参数，使用 length 与 gutter。

<DemoCard scene-id="code-input-size" title="格数与间距">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
</script>
<template>
  <m-code-input v-model="value" :length="4" :gutter="24" variant="filled" />
</template>
```

</DemoCard>

## API

### m-code-input Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string` | `''` | 受控值，配合 v-model |
| length | `number` | `6` | 验证码格数 |
| variant | `'outlined' \| 'filled' \| 'underline'` | `'outlined'` | 视觉形态，按本组件枚举 |
| inputType | `'number' \| 'text'` | `'number'` | number / text |
| mask | `boolean \| string` | `false` | true 使用默认掩码；字符串为自定义掩码 |
| status | `'default' \| 'error'` | `'default'` | default / error |
| disabled | `boolean` | `false` | 禁用交互 |
| gutter | `number` | `16` | 格间距，单位 rpx |
| useSystemKeyboard | `boolean` | `true` | 唤起系统键盘；false 时业务可接入 m-keyboard |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-code-input Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: string) => void` | 更新双向绑定值 |
| change | `(value: string) => void` | 值发生变化 |
| complete | `(value: string) => void` | 验证码长度达到 length |
| focus | `() => void` | 聚焦 |
| blur | `() => void` | 失焦 |

### m-code-input Slots

无。

### m-code-input Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器以按钮格子和屏内数字键盘模拟输入；原生可选择系统键盘或 m-keyboard。variant 为 outlined / filled / underline，与 Input 的 underlined 拼写不同。complete 只通知输入达到指定长度，不自动关闭键盘。
