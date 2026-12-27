---
title: Search 搜索
description: "`m-search` 提供搜索输入、形状和操作区；action 默认空字符串。"
component: search
---

# Search 搜索

`m-search` 提供搜索输入、形状和操作区；action 默认空字符串。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础搜索

需显式 action=取消；默认 actionTrigger=input，在聚焦或有文字时显示操作区。

<DemoCard scene-id="search-basic" title="基础搜索">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
const result = ref('');
</script>
<template>
  <m-search v-model="value" action="取消" @submit="result = $event" @action-click="value = ''" />
  <m-text :text="result" />
</template>
```

</DemoCard>

### 输入框形状

shape 支持 square 与 round。

<DemoCard scene-id="search-shape" title="输入框形状">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
</script>
<template>
  <m-search v-model="value" shape="round" />
  <m-search v-model="value" shape="square" />
</template>
```

</DemoCard>

### 搜索操作

actionTrigger=always 始终展示搜索操作。

<DemoCard scene-id="search-action" title="搜索操作">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
const result = ref('');
</script>
<template>
  <m-search v-model="value" action="搜索" action-trigger="always" @submit="result = $event" @action-click="result = value" />
  <m-text :text="`提交搜索：${result}`" />
</template>
```

</DemoCard>

## API

### m-search Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string` | `''` | 受控值，配合 v-model |
| placeholder | `string` | `'请输入搜索关键词'` | 输入或未选择提示 |
| shape | `'square' \| 'round'` | `'round'` | 选框或搜索框形状 |
| action | `string` | `''` | 搜索操作文案，空字符串不显示操作区 |
| actionTrigger | `'always' \| 'input'` | `'input'` | always 始终显示；input 在聚焦或有文字时显示 |
| clearable | `boolean` | `true` | 显示清空入口 |
| disabled | `boolean` | `false` | 禁用交互 |
| cursorColor | `string` | `'#1677ff'` | 原生光标颜色 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-search Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: string) => void` | 更新双向绑定值 |
| change | `(value: string) => void` | 值发生变化 |
| submit | `(value: string) => void` | 提交搜索 |
| clear | `() => void` | 清空输入 |
| action-click | `() => void` | 点击搜索操作区 |
| focus | `(event: unknown) => void` | 聚焦 |
| blur | `(event: unknown) => void` | 失焦 |

### m-search Slots

无。

### m-search Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

小程序端内置 useOptimisticFocus，在 touchstart 先给出轻环高亮，随后与原生 focus/blur 同步，避免软键盘唤起导致的边框反馈延迟。浏览器通过原生 HTML 控件与 :focus-within 展示 2px（4rpx）轻环，不模拟系统软键盘。 浏览器取消按钮使用宽度/透明度过渡；原生显示时机以组件实现为准。
