---
title: Transition 过渡
description: "`m-transition` 提供九种 CSS 过渡预设，支持时长、显隐与关闭后销毁。"
component: transition
---

# Transition 过渡

`m-transition` 提供九种 CSS 过渡预设，支持时长、显隐与关闭后销毁。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 标准过渡

九种预设：`fade`、`fade-up`、`fade-down`、`zoom`、`dialog-bounce`、`slide-up`、`slide-down`、`slide-left`、`slide-right`。点击手机中的预设可重播入场。

<DemoCard scene-id="transition-presets" title="标准过渡">

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import type { MTransitionName } from 'maple-uni';
const name = ref<MTransitionName>('fade');
const show = ref(true);
const replayKey = ref(0);
let timer: ReturnType<typeof setTimeout> | undefined;
function replay(value: MTransitionName) {
  clearTimeout(timer);
  name.value = value;
  show.value = false;
  replayKey.value += 1;
  timer = setTimeout(() => { show.value = true; }, 50);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <m-button @click="replay('slide-up')">重播向上滑入</m-button>
  <m-button @click="show = !show">切换显隐</m-button>
  <m-transition :key="replayKey" :show="show" :name="name"><view>过渡内容</view></m-transition>
</template>
```

</DemoCard>

### 自定义时长

`duration` 单位为毫秒，同时控制样式过渡和生命周期事件计时。

<DemoCard scene-id="transition-duration" title="自定义时长">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = !show">切换显隐</m-button>
  <m-transition :show="show" name="fade-up" :duration="600"><view>600ms 过渡</view></m-transition>
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 显隐状态 |
| name | `MTransitionName` | `'fade'` | 上述九种预设之一 |
| duration | `number` | `240` | 过渡时长，单位 ms |
| destroyOnClose | `boolean` | `true` | 关闭后移除节点；false 时保留并隐藏 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| before-enter | `() => void` | 入场开始前 |
| after-enter | `() => void` | 入场延迟与 duration 计时结束后 |
| before-leave | `() => void` | 离场开始前 |
| after-leave | `() => void` | 离场完成后 |
| click | `(event: unknown) => void` | 点击内容时 |

### Slots

| 插槽 | 说明 |
| --- | --- |
| default | 参与过渡的内容 |

### Expose

无公开实例方法。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，宿主布局与动画需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '用于文档交互预览，原生能力按下方说明模拟' }
]" />

不提供命令式实例方法，使用 `show` 控制。初始 `show=true` 直接显示，不播放入场；从 false 切换到 true 才播放。演示通过重建舞台并延迟显示重播，重置会清理演示与组件计时器。浏览器开启减少动态效果偏好时会缩短动画，事件仍按组件计时触发。
