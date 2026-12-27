---
title: DateTimePicker 日期时间
description: "`m-date-time-picker` 支持 date、datetime、time 和 year-month 模式。"
component: date-time-picker
---

# DateTimePicker 日期时间

`m-date-time-picker` 支持 date、datetime、time 和 year-month 模式。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 日期选择

值格式 YYYY-MM-DD。

<DemoCard scene-id="dt-picker-date" title="日期选择">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref('2026-05-08');
</script>
<template>
  <m-button @click="show = true">选择日期</m-button>
  <m-date-time-picker v-model="value" v-model:show="show" mode="date" />
</template>
```

</DemoCard>

### 日期时间

值格式 YYYY-MM-DD HH:mm。

<DemoCard scene-id="dt-picker-datetime" title="日期时间">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref('2026-05-08 10:30');
</script>
<template>
  <m-button @click="show = true">日期与时间</m-button>
  <m-date-time-picker v-model="value" v-model:show="show" mode="datetime" />
</template>
```

</DemoCard>

### 时间选择

值格式 HH:mm；year-month 另支持 YYYY-MM。

<DemoCard scene-id="dt-picker-time" title="时间选择">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref('10:30');
</script>
<template>
  <m-button @click="show = true">选择时间</m-button>
  <m-date-time-picker v-model="value" v-model:show="show" mode="time" />
</template>
```

</DemoCard>

## API

### m-date-time-picker Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 弹层显隐，配合 v-model:show |
| modelValue | `string` | `''` | 受控值，配合 v-model |
| mode | `MDateTimeMode` | `'date'` | 键盘或时间模式，详见枚举 |
| title | `string` | `'选择时间'` | 弹层或字段标题 |
| minYear | `number` | `2020` | 年份下界 |
| maxYear | `number` | `2035` | 年份上界 |
| cancelText | `string` | `'取消'` | 取消按钮文案 |
| confirmText | `string` | `'确认'` | 确认按钮文案 |

### m-date-time-picker Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 更新弹层显隐 |
| update:modelValue | `(value: string) => void` | 更新双向绑定值 |
| confirm | `(payload: { value: string }) => void` | 确认操作 |
| cancel | `() => void` | 取消选择或遮罩关闭 |

### m-date-time-picker Slots

无。

### m-date-time-picker Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

小程序由 picker-view 提供滚轮交互，年份默认 2020–2035，并按年月修正天数。浏览器使用屏内展开列表，避免唤起越出手机壳的浏览器日期弹窗。确认后格式化回显，取消不提交临时选择。
