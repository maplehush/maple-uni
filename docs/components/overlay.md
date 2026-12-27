---
title: Overlay 遮罩
description: "`m-overlay` 提供半透明背景、模糊与默认插槽，点击关闭由业务处理。"
component: overlay
---

# Overlay 遮罩

`m-overlay` 提供半透明背景、模糊与默认插槽，点击关闭由业务处理。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础遮罩

当前实现点击仅发出 click，需显式设置 show=false。

<DemoCard scene-id="overlay-basic" title="基础遮罩">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">显示基础遮罩</m-button>
  <m-overlay :show="show" @click="show = false" />
</template>
```

</DemoCard>

### 毛玻璃遮罩

blur 开启背景模糊。

<DemoCard scene-id="overlay-blur" title="毛玻璃遮罩">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">显示模糊遮罩</m-button>
  <m-overlay :show="show" blur @click="show = false" />
</template>
```

</DemoCard>

### 嵌入内容

内容区可停止冒泡，避免点击卡片时关闭遮罩。

<DemoCard scene-id="overlay-content" title="嵌入内容">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">显示内容卡片</m-button>
  <m-overlay :show="show" @click="show = false">
    <view style="padding: 40rpx; background: var(--m-bg-color-container)" @click.stop>卡片内容<m-button @click="show = false">关闭卡片</m-button></view>
  </m-overlay>
</template>
```

</DemoCard>

## API

### m-overlay Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| zIndex | `number` | `1000` | 固定层层级 |
| duration | `number` | `240` | 展示或过渡时长，单位 ms；提示类 0 不自动关闭 |
| blur | `boolean` | `false` | 遮罩背景模糊 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-overlay Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| click | `() => void` | 点击触发 |

### m-overlay Slots

| 插槽 | 说明 |
| --- | --- |
| default | 遮罩内内容 |

### m-overlay Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'root-portal 固定高层承载弹层；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '固定层高 z-index 兜底，原生遮挡需确认；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '屏内隔离定位，不覆盖外部正文' }
]" />

微信端由源码 root-portal 承载固定高层，支付宝端需核对固定层高 z-index 兜底的原生遮挡表现；本次未做真机验收。浏览器不创建 portal 到页面根节点，所有遮罩与提示严格限制在手机屏幕内。 虽声明 update:show 事件，当前点击实现不自动发出显隐更新；使用 @click 处理关闭。
