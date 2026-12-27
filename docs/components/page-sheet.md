---
title: PageSheet 半屏页面
description: "`m-page-sheet` 在微信使用 page-container，其他端通过 Popup 兜底。"
component: page-sheet
---

# PageSheet 半屏页面

`m-page-sheet` 在微信使用 page-container，其他端通过 Popup 兜底。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 半屏页面

showHandle 默认 true，可显示顶部灰色把手。

<DemoCard scene-id="page-sheet-basic" title="半屏页面">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">打开半屏页面</m-button>
  <m-page-sheet v-model:show="show" title="半屏页面" :round="false"><view style="height: 480rpx; padding: 32rpx">半屏页面内容</view></m-page-sheet>
</template>
```

</DemoCard>

### 圆角抽屉

round 默认 true，标题栏提供关闭入口。

<DemoCard scene-id="page-sheet-round" title="圆角抽屉">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">打开圆角抽屉</m-button>
  <m-page-sheet v-model:show="show" title="半屏页面" round><view style="height: 480rpx; padding: 32rpx">圆角内容</view></m-page-sheet>
</template>
```

</DemoCard>

## API

### m-page-sheet Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| title | `string` | `''` | 提示标题或弹层标题 |
| round | `boolean` | `true` | 对应边缘圆角 |
| overlay | `boolean` | `true` | 显示背景遮罩 |
| showHandle | `boolean` | `true` | 显示顶部灰色把手 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-page-sheet Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| close | `() => void` | 关闭通知或弹层 |

### m-page-sheet Slots

| 插槽 | 说明 |
| --- | --- |
| default | 页面内容 |

### m-page-sheet Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'page-container 原生页面容器；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: 'Popup 平滑抽屉兜底；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '屏内抽屉模拟，不复制原生跟手关闭' }
]" />

微信由原生 page-container 处理页面容器与离场事件，系统下拉关闭效果需真机验收。支付宝使用 Popup 兜底，浏览器使用屏内抽屉，仅模拟关闭、圆角和把手，不复制原生跟手行为。
