---
title: Toast 轻提示
description: "`m-toast` 提供顶部轻卡与居中磨砂提示，支持语义图标和加载反馈。"
component: toast
---

# Toast 轻提示

`m-toast` 提供顶部轻卡与居中磨砂提示，支持语义图标和加载反馈。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 提示位置

position=top 的 auto 表面为浅色，center 为深色。

<DemoCard scene-id="toast-position" title="提示位置">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const position = ref<'top' | 'center'>('top');
</script>
<template>
  <m-button @click="position = 'top'; show = true">顶部白卡</m-button>
  <m-button @click="position = 'center'; show = true">居中磨砂</m-button>
  <m-toast v-model:show="show" :position="position" title="轻提示内容" />
</template>
```

</DemoCard>

### 语义提示

theme 包含 info / success / warning / error / loading / none。

<DemoCard scene-id="toast-theme" title="语义提示">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const theme = ref<'info' | 'success' | 'warning' | 'error'>('success');
</script>
<template>
  <m-button @click="show = true">显示成功提示</m-button>
  <m-toast v-model:show="show" :theme="theme" title="操作成功" />
</template>
```

</DemoCard>

### 加载反馈

duration=0 可保持显示；使用业务计时切换完成提示，并清理计时器。

<DemoCard scene-id="toast-loading" title="加载反馈">

```vue
<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from 'vue';
const show = ref(false);
const loading = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;
function run() {
  clearTimeout(timer);
  loading.value = true;
  show.value = true;
  timer = setTimeout(async () => {
    show.value = false;
    loading.value = false;
    await nextTick();
    show.value = true;
  }, 1500);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <m-button @click="run">模拟加载</m-button>
  <m-toast v-model:show="show" position="center" :theme="loading ? 'loading' : 'success'" :title="loading ? '加载中...' : '加载完成'" :duration="loading ? 0 : 900" />
</template>
```

</DemoCard>

## API

### m-toast Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| title | `string` | `''` | 提示标题或弹层标题 |
| description | `string` | `''` | 副标题或顶部说明 |
| theme | `MToastTheme` | `'info'` | 语义或表面主题，详见场景枚举 |
| position | `MToastPosition` | `'top'` | top / center |
| surface | `MToastSurface` | `'auto'` | auto / dark / light；auto 随 position 决定 |
| direction | `MToastDirection` | `undefined` | row / column；未传时按位置和图标推导 |
| forbidClick | `boolean` | `false` | 阻止提示背后点击 |
| duration | `number` | `2000` | 展示或过渡时长，单位 ms；提示类 0 不自动关闭 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-toast Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| close | `() => void` | 关闭通知或弹层 |

### m-toast Slots

无。

### m-toast Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'root-portal 固定高层承载弹层；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '固定层高 z-index 兜底，原生遮挡需确认；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '屏内隔离定位，不覆盖外部正文' }
]" />

微信端由源码 root-portal 承载固定高层，支付宝端需核对固定层高 z-index 兜底的原生遮挡表现；本次未做真机验收。浏览器不创建 portal 到页面根节点，所有遮罩与提示严格限制在手机屏幕内。 原生 duration 默认 2000ms，0 不自动关闭。浏览器点击新提示会清除旧计时器，加载 1.5 秒后显示完成并自动关闭，重置会中止整个流程。
