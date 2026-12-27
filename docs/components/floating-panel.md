---
title: FloatingPanel 浮动面板
description: "`m-floating-panel` 支持拖拽、内容滚动与高度吸附，所有高度单位为 px。"
component: floating-panel
---

# FloatingPanel 浮动面板

`m-floating-panel` 支持拖拽、内容滚动与高度吸附，所有高度单位为 px。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 拖拽面板

使用 v-model:height 接收拖拽结束后的吸附高度。

<DemoCard scene-id="floating-panel-basic" title="拖拽面板">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const height = ref(120);
</script>
<template>
  <m-floating-panel v-model:height="height"><view style="padding: 32rpx">面板内容</view></m-floating-panel>
</template>
```

</DemoCard>

### 多档吸附

anchors 配置低/中/高档位；高度由业务可直接设置。

<DemoCard scene-id="floating-panel-anchors" title="多档吸附">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const height = ref(160);
const anchors = [80, 160, 260];
</script>
<template>
  <m-button v-for="anchor in anchors" :key="anchor" @click="height = anchor">{{ anchor }}px</m-button>
  <m-floating-panel v-model:height="height" :anchors="anchors"><view style="padding: 32rpx">可滚动内容</view></m-floating-panel>
</template>
```

</DemoCard>

## API

### m-floating-panel Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| height | `number` | `120` | 面板高度，单位 px |
| anchors | `number[]` | `[120, 360, 580]` | 吸附高度数组，单位 px |
| contentDraggable | `boolean` | `true` | 内容区可参与拖拽，高位可滚动 |
| zIndex | `number` | `92` | 固定层层级 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-floating-panel Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:height | `(height: number) => void` | 吸附高度更新 |
| height-change | `(payload: { height: number }) => void` | 拖拽结束吸附到新高度 |

### m-floating-panel Slots

| 插槽 | 说明 |
| --- | --- |
| default | 面板滚动内容 |

### m-floating-panel Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '原生触摸与方向锁；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '原生触摸手势；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '指针拖拽与快捷按钮，限制在手机屏内' }
]" />

原生固定在页面底部，支持头部与内容区的触摸拖拽、边界阻尼和最近档位吸附。浏览器在 300px 局部容器中用 Pointer Events 模拟，仅拖动头部把手，档位为 80/160/260px，不影响正文滚动。真机手势与方向锁需在微信/支付宝核对。
