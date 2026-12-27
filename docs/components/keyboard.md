---
title: Keyboard 键盘
description: "`m-keyboard` 提供 number、digit、idcard、plate 四种键盘，input/delete 由业务更新输入值。"
component: keyboard
---

# Keyboard 键盘

`m-keyboard` 提供 number、digit、idcard、plate 四种键盘，input/delete 由业务更新输入值。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 数字键盘

键盘不使用 v-model:value；业务处理 input 与 delete。

<DemoCard scene-id="keyboard-number" title="数字键盘">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref('');
</script>
<template>
  <m-button @click="show = true">输入数字</m-button>
  <m-keyboard v-model:show="show" mode="number" @input="value += $event" @delete="value = value.slice(0, -1)" />
  <m-text :text="value" />
</template>
```

</DemoCard>

### 身份证键盘

idcard 提供 X，长度限制由业务控制。

<DemoCard scene-id="keyboard-idcard" title="身份证键盘">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref('');
</script>
<template>
  <m-button @click="show = true">输入身份证</m-button>
  <m-keyboard v-model:show="show" mode="idcard" @input="value = (value + $event).slice(0, 18)" @delete="value = value.slice(0, -1)" />
</template>
```

</DemoCard>

### 车牌键盘

真实 mode 为 plate，不是 car。value 用于同步省份/字母面板。

<DemoCard scene-id="keyboard-car" title="车牌键盘">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref('');
</script>
<template>
  <m-button @click="show = true">输入车牌</m-button>
  <m-keyboard v-model:show="show" mode="plate" :value="value" @input="value = (value + $event).slice(0, 8)" @delete="value = value.slice(0, -1)" />
  <m-text :text="value" />
</template>
```

</DemoCard>

## API

### m-keyboard Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 弹层显隐，配合 v-model:show |
| title | `string` | `''` | 弹层或字段标题 |
| mode | `MKeyboardMode` | `'number'` | 键盘或时间模式，详见枚举 |
| value | `string` | `undefined` | 键盘车牌值或显示值 |
| random | `boolean` | `false` | 数字随机排序 |
| overlay | `boolean` | `false` | 显示遮罩 |
| confirmText | `string` | `'完成'` | 确认按钮文案 |

### m-keyboard Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 更新弹层显隐 |
| input | `(key: string) => void` | 按键输入 |
| delete | `() => void` | 退格 |
| confirm | `() => void` | 确认操作 |
| close | `() => void` | 关闭弹层 |

### m-keyboard Slots

无。

### m-keyboard Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器按键布局为轻量适配，先省份后字母，始终使用屏内遮罩；原生 overlay 默认 false，支持完整省份切换与随机数字。Keyboard 没有 customClass/customStyle 或默认插槽。
