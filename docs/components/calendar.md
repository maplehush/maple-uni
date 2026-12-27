---
title: Calendar 日历
description: "`m-calendar` 支持单选、区间、多选与内嵌，区间默认使用通用 开始 / 结束。"
component: calendar
---

# Calendar 日历

`m-calendar` 支持单选、区间、多选与内嵌，区间默认使用通用 开始 / 结束。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 弹窗单选

modelValue 为 YYYY-MM-DD 字符串，show 控制弹层。

<DemoCard scene-id="calendar-single" title="弹窗单选">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref('');
</script>
<template>
  <m-button @click="show = true">选择单个日期</m-button>
  <m-calendar v-model="value" v-model:show="show" type="single" min-date="2026-05-01" max-date="2026-05-31" />
</template>
```

</DemoCard>

### 弹窗区间选择

区间值是两个日期字符串；默认 startText=开始、endText=结束。

<DemoCard scene-id="calendar-range" title="弹窗区间选择">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref<string[]>([]);
</script>
<template>
  <m-button @click="show = true">选择开始 / 结束日期</m-button>
  <m-calendar v-model="value" v-model:show="show" type="range" min-date="2026-05-01" max-date="2026-05-31" />
</template>
```

</DemoCard>

### 多选与自定义角标

formatter 返回修改后的 day，可设置 bottomInfo、topInfo、disabled、className。

<DemoCard scene-id="calendar-multiple" title="多选与自定义角标">

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { MCalendarDay } from 'maple-uni';
const show = ref(false);
const value = ref<string[]>([]);
function formatter(day: MCalendarDay): MCalendarDay {
  if (day.day === 10) { day.disabled = true; day.bottomInfo = '休'; }
  if (day.day === 14) day.bottomInfo = '¥399';
  return day;
}
</script>
<template>
  <m-button @click="show = true">选择多个日期</m-button>
  <m-calendar v-model="value" v-model:show="show" type="multiple" :formatter="formatter" min-date="2026-05-01" max-date="2026-05-31" />
</template>
```

</DemoCard>

### 内嵌平铺模式

poppable=false 直接渲染，不需要 show=true。2024 年 2 月用于展示闰日。

<DemoCard scene-id="calendar-inline" title="内嵌平铺模式">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('2024-02-29');
</script>
<template>
  <m-calendar v-model="value" :poppable="false" min-date="2024-02-01" max-date="2024-02-29" />
</template>
```

</DemoCard>

## API

### m-calendar Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 弹层显隐，配合 v-model:show |
| modelValue | `MCalendarValue` | `''` | 受控值，配合 v-model |
| type | `MCalendarType` | `'single'` | 输入或日期选择类型 |
| title | `string` | `'选择日期'` | 弹层或字段标题 |
| poppable | `boolean` | `true` | true 弹窗；false 内嵌，不依赖 show |
| startText | `string` | `'开始'` | 区间开始标记，默认 开始 |
| endText | `string` | `'结束'` | 区间结束标记，默认 结束 |
| minDate | `string \| Date` | `undefined` | 可选最小日期 |
| maxDate | `string \| Date` | `undefined` | 可选最大日期 |
| maxRange | `number` | `0` | 区间最大天数；0 不限制 |
| firstDayOfWeek | `number` | `1` | 每周起始日，0 周日，1 周一 |
| showConfirm | `boolean` | `true` | 显示确认按钮 |
| confirmText | `string` | `'确认'` | 确认按钮文案 |
| formatter | `(day: MCalendarDay) => MCalendarDay` | `undefined` | 自定义日期角标、禁用或类名，返回修改后的 day |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-calendar Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 更新弹层显隐 |
| update:modelValue | `(value: MCalendarValue) => void` | 更新双向绑定值 |
| select | `(value: MCalendarValue) => void` | 日期点选 |
| confirm | `(value: MCalendarValue) => void` | 确认操作 |
| close | `() => void` | 关闭弹层 |

### m-calendar Slots

无。

### m-calendar Expose

无公开实例方法。

### MCalendarDay

包含 date: Date、dateStr: string、day: number、type。type 为 empty / normal / selected / start / middle / end / start-end / disabled；可选 topInfo、bottomInfo、disabled、className。formatter 应返回处理后的 day，不要直接使用仅限酒店业务的默认文案。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器在单个月份中模拟选择，含正确周偏移、区间标记、休息日禁用、价格角标和闰日。原生可按 minDate/maxDate 渲染日期范围。所有弹层限制在手机屏内，重置会清空弹窗与选择。MCalendarValue 为 string 或 string[]，MCalendarType 为 single / range / multiple。
