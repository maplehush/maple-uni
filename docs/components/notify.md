---
title: Notify 通知
description: "`m-notify` 在顶部展示通栏消息，支持主题、时长与偏移。"
component: notify
---

# Notify 通知

`m-notify` 在顶部展示通栏消息，支持主题、时长与偏移。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 通知主题

primary / success / warning / danger 四种主题。

<DemoCard scene-id="notify-theme" title="通知主题">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const theme = ref<'primary' | 'success' | 'warning' | 'danger'>('primary');
</script>
<template>
  <m-button @click="theme = 'success'; show = true">显示成功通知</m-button>
  <m-notify v-model:show="show" :theme="theme" message="通知消息" />
</template>
```

</DemoCard>

### 展示时长

duration=0 不自动收起，业务可通过 show 手动关闭。

<DemoCard scene-id="notify-duration" title="展示时长">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">常驻通知</m-button>
  <m-button @click="show = false">关闭通知</m-button>
  <m-notify v-model:show="show" message="请查看此通知" :duration="0" />
</template>
```

</DemoCard>

## API

### m-notify Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| message | `string` | `''` | 通知文案 |
| theme | `MNotifyTheme` | `'primary'` | 语义或表面主题，详见场景枚举 |
| duration | `number` | `2400` | 展示或过渡时长，单位 ms；提示类 0 不自动关闭 |
| offsetTop | `number` | `-1` | 顶部偏移 px，-1 使用导航栏总高度 |

### m-notify Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| click | `() => void` | 点击触发 |
| close | `() => void` | 关闭通知或弹层 |

### m-notify Slots

无。

### m-notify Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'root-portal 固定高层承载弹层；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '固定层高 z-index 兜底，原生遮挡需确认；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '屏内隔离定位，不覆盖外部正文' }
]" />

微信端由源码 root-portal 承载固定高层，支付宝端需核对固定层高 z-index 兜底的原生遮挡表现；本次未做真机验收。浏览器不创建 portal 到页面根节点，所有遮罩与提示严格限制在手机屏幕内。 offsetTop=-1 时使用导航栏总高度。浏览器手机屏幕起点已位于导航栏下方，通知从该区域顶部显示。
