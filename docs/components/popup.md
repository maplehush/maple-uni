---
title: Popup 弹出层
description: "`m-popup` 支持五向弹出、边缘圆角、关闭按钮和透明海报模式。"
component: popup
---

# Popup 弹出层

`m-popup` 支持五向弹出、边缘圆角、关闭按钮和透明海报模式。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 弹出位置

top / bottom / left / right / center 五种位置。

<DemoCard scene-id="popup-placement" title="弹出位置">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const placement = ref<'top' | 'bottom' | 'left' | 'right' | 'center'>('bottom');
</script>
<template>
  <m-button @click="placement = 'left'; show = true">左侧弹出</m-button>
  <m-popup v-model:show="show" :placement="placement" :round="false"><view style="padding: 32rpx">弹层内容</view></m-popup>
</template>
```

</DemoCard>

### 圆角弹层

round 默认 true，本例显式开启。

<DemoCard scene-id="popup-round" title="圆角弹层">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">底部圆角弹出层</m-button>
  <m-popup v-model:show="show" placement="bottom" round><view style="padding: 40rpx">圆角内容</view></m-popup>
</template>
```

</DemoCard>

### 标题与关闭按钮

Popup 没有 title 参数，标题由默认插槽实现。

<DemoCard scene-id="popup-closable" title="标题与关闭按钮">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">打开带标题弹层</m-button>
  <m-popup v-model:show="show" closable><view style="padding: 40rpx"><text>弹层标题</text><view>弹层正文</view></view></m-popup>
</template>
```

</DemoCard>

### 透明海报

transparent 保留透明背景；关闭按钮放在 bottom-center。

<DemoCard scene-id="popup-poster" title="透明海报">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">打开活动海报弹层</m-button>
  <m-popup v-model:show="show" placement="center" transparent closable close-btn-position="bottom-center">
    <view style="padding: 80rpx 40rpx; background: var(--m-primary-color); color: white; border-radius: 32rpx">maple-uni 活动海报</view>
  </m-popup>
</template>
```

</DemoCard>

## API

### m-popup Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| placement | `MPopupPlacement` | `'bottom'` | 弹出位置 |
| overlay | `boolean` | `true` | 显示背景遮罩 |
| overlayBlur | `boolean` | `false` | 遮罩背景模糊 |
| closeOnOverlayClick | `boolean` | `true` | 点击遮罩关闭 |
| round | `boolean` | `true` | 对应边缘圆角 |
| transparent | `boolean` | `false` | 透明弹层背景 |
| showHandle | `boolean` | `false` | 显示顶部灰色把手 |
| closable | `boolean` | `false` | 显示关闭按钮或关闭入口 |
| closeBtnPosition | `MPopupCloseBtnPosition` | `'top-right'` | top-right / bottom-center |
| zIndex | `number` | `1000` | 固定层层级 |
| duration | `number` | `240` | 展示或过渡时长，单位 ms；提示类 0 不自动关闭 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-popup Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| close | `() => void` | 关闭通知或弹层 |

### m-popup Slots

| 插槽 | 说明 |
| --- | --- |
| default | 弹层正文 |
| close | 替换默认关闭图标 |

### m-popup Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'root-portal 固定高层承载弹层；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '固定层高 z-index 兜底，原生遮挡需确认；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '屏内隔离定位，不覆盖外部正文' }
]" />

微信端由源码 root-portal 承载固定高层，支付宝端需核对固定层高 z-index 兜底的原生遮挡表现；本次未做真机验收。浏览器不创建 portal 到页面根节点，所有遮罩与提示严格限制在手机屏幕内。
