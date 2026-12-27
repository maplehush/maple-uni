---
title: Textarea 多行输入
description: "`m-textarea` 提供多行编辑、字数统计、自动高度和禁用态。"
component: textarea
---

# Textarea 多行输入

`m-textarea` 提供多行编辑、字数统计、自动高度和禁用态。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 多行输入

使用 v-model 绑定字符串。

<DemoCard scene-id="textarea-basic" title="多行输入">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
</script>
<template>
  <m-textarea v-model="value" placeholder="请输入内容" />
</template>
```

</DemoCard>

### 字数统计

实际参数为 indicator，配合 maxlength。

<DemoCard scene-id="textarea-count" title="字数统计">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('Maple Uni');
</script>
<template>
  <m-textarea v-model="value" indicator :maxlength="50" />
</template>
```

</DemoCard>

### 自动增高

实际参数为 autoHeight，不是 autosize。

<DemoCard scene-id="textarea-autosize" title="自动增高">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('');
</script>
<template>
  <m-textarea v-model="value" auto-height />
</template>
```

</DemoCard>

### 禁用状态

disabled 不允许编辑。

<DemoCard scene-id="textarea-disabled" title="禁用状态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('当前内容不可编辑');
</script>
<template>
  <m-textarea v-model="value" disabled />
</template>
```

</DemoCard>

## API

### m-textarea Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string` | `''` | 受控值，配合 v-model |
| placeholder | `string` | `'请输入内容...'` | 输入或未选择提示 |
| maxlength | `number` | `200` | 最大字符数 |
| indicator | `boolean` | `false` | 显示字数统计 |
| autoHeight | `boolean` | `false` | 根据内容自动增高 |
| disabled | `boolean` | `false` | 禁用交互 |
| readonly | `boolean` | `false` | 只读 |
| cursorColor | `string` | `'#1677ff'` | 原生光标颜色 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-textarea Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: string) => void` | 更新双向绑定值 |
| change | `(value: string) => void` | 值发生变化 |
| focus | `(event: unknown) => void` | 聚焦 |
| blur | `(event: unknown) => void` | 失焦 |

### m-textarea Slots

无。

### m-textarea Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

小程序端内置 useOptimisticFocus，在 touchstart 先给出轻环高亮，随后与原生 focus/blur 同步，避免软键盘唤起导致的边框反馈延迟。浏览器通过原生 HTML 控件与 :focus-within 展示 2px（4rpx）轻环，不模拟系统软键盘。 浏览器保留右下角调整尺寸细节，autoHeight 演示随输入内容增高。
