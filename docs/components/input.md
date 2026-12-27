---
title: Input 输入框
description: "`m-input` 支持双向绑定、四种形态、清空、密码与外部错误提示。"
component: input
---

# Input 输入框

`m-input` 支持双向绑定、四种形态、清空、密码与外部错误提示。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 双向绑定

通过 v-model 获取输入值。

<DemoCard scene-id="input-basic" title="双向绑定">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
</script>
<template>
  <m-input v-model="value" placeholder="请输入用户名" />
  <m-text :text="`当前值：${value}`" />
</template>
```

</DemoCard>

### 输入形态

outlined / filled / underlined / borderless 独立展示。

<DemoCard scene-id="input-variant" title="输入形态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
</script>
<template>
  <m-input v-model="value" variant="outlined" />
  <m-input v-model="value" variant="filled" />
  <m-input v-model="value" variant="underlined" />
  <m-input v-model="value" variant="borderless" />
</template>
```

</DemoCard>

### 一键清空

clearable 在有文字且可编辑时显示清空入口。

<DemoCard scene-id="input-clearable" title="一键清空">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('可清空内容');
</script>
<template>
  <m-input v-model="value" clearable />
</template>
```

</DemoCard>

### 密码输入

password 隐藏输入文字。浏览器演示额外提供显隐切换按钮。

<DemoCard scene-id="input-password" title="密码输入">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('maple123');
</script>
<template>
  <m-input v-model="value" password />
</template>
```

</DemoCard>

### 错误提示

errorMessage 在控件外部下方展示，校验逻辑由业务提供。

<DemoCard scene-id="input-error" title="错误提示">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const phone = ref('123');
</script>
<template>
  <m-input v-model="phone" :error-message="phone && !/^1\d{10}$/.test(phone) ? '请输入正确的 11 位手机号' : ''" />
</template>
```

</DemoCard>

## API

### m-input Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number` | `''` | 受控值，配合 v-model |
| label | `string` | `''` | 标签文案 |
| labelWidth | `string \| number` | `'148rpx'` | 标签宽度，数字默认 rpx |
| placeholder | `string` | `'请输入'` | 输入或未选择提示 |
| type | `'text' \| 'number' \| 'digit' \| 'idcard'` | `'text'` | 输入或日期选择类型 |
| variant | `'outlined' \| 'filled' \| 'underlined' \| 'borderless'` | `'outlined'` | 视觉形态，按本组件枚举 |
| password | `boolean` | `false` | 密码输入 |
| clearable | `boolean` | `false` | 显示清空入口 |
| disabled | `boolean` | `false` | 禁用交互 |
| readonly | `boolean` | `false` | 只读 |
| required | `boolean` | `false` | 显示必填标记；校验仍需规则 |
| maxlength | `number` | `140` | 最大字符数 |
| errorMessage | `string` | `''` | 输入框外部错误文案 |
| cursorColor | `string` | `'#1677ff'` | 原生光标颜色 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-input Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: string) => void` | 更新双向绑定值 |
| change | `(value: string) => void` | 值发生变化 |
| clear | `() => void` | 清空输入 |
| focus | `(event: unknown) => void` | 聚焦 |
| blur | `(event: unknown) => void` | 失焦 |
| confirm | `(value: string) => void` | 确认操作 |

### m-input Slots

| 插槽 | 说明 |
| --- | --- |
| prefix | 输入框前置内容 |
| suffix | 输入框后置内容 |

### m-input Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

小程序端内置 useOptimisticFocus，在 touchstart 先给出轻环高亮，随后与原生 focus/blur 同步，避免软键盘唤起导致的边框反馈延迟。浏览器通过原生 HTML 控件与 :focus-within 展示 2px（4rpx）轻环，不模拟系统软键盘。
