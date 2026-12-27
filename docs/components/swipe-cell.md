---
title: SwipeCell 滑动单元格
description: "`m-swipe-cell` 支持左右操作槽位，原生只暴露 close()，没有 open() 或 beforeClose 参数。"
component: swipe-cell
---

# SwipeCell 滑动单元格

`m-swipe-cell` 支持左右操作槽位，原生只暴露 close()，没有 open() 或 beforeClose 参数。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 右侧操作

rightWidth 单位为 px；手机辅助展开/收起按钮属于浏览器演示补充。

<DemoCard scene-id="swipe-cell-basic" title="右侧操作">

```vue
<template>
  <m-swipe-cell :right-width="80">
    <view style="padding: 32rpx">可滑动条目</view>
    <template #right><m-button color="danger">删除</m-button></template>
  </m-swipe-cell>
</template>
```

</DemoCard>

### 双向操作

左右槽位宽度由业务按按钮数量设置。

<DemoCard scene-id="swipe-cell-both" title="双向操作">

```vue
<template>
  <m-swipe-cell :left-width="60" :right-width="130">
    <template #left><m-button>已读</m-button></template>
    <view style="padding: 32rpx">双向滑动条目</view>
    <template #right><m-button>收藏</m-button><m-button color="danger">删除</m-button></template>
  </m-swipe-cell>
</template>
```

</DemoCard>

### 异步关闭确认

业务确认后调用 close，演示计时器在卸载时取消。

<DemoCard scene-id="swipe-cell-async" title="异步关闭确认">

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
const cell = ref<{ close: () => void }>();
const confirm = ref(false);
const result = ref('');
let timer: ReturnType<typeof setTimeout> | undefined;
function remove() {
  clearTimeout(timer);
  timer = setTimeout(() => { cell.value?.close(); result.value = '已确认删除（模拟）'; }, 400);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <m-swipe-cell ref="cell" :right-width="80">
    <view style="padding: 32rpx">删除前确认</view>
    <template #right><m-button color="danger" @click="confirm = true">删除</m-button></template>
  </m-swipe-cell>
  <m-dialog v-model:show="confirm" title="删除确认" content="是否删除此演示条目？" @confirm="remove" />
  <m-text :text="result" />
</template>
```

</DemoCard>

## API

### m-swipe-cell Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| leftWidth | `number` | `0` | 左侧操作区宽度，px |
| rightWidth | `number` | `80` | 右侧操作区宽度，px |
| disabled | `boolean` | `false` | 禁用滑动交互 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-swipe-cell Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| open | `(payload: { position: 'left' \| 'right' }) => void` | 展开左侧或右侧操作区 |
| close | `() => void` | 关闭通知或弹层 |

### m-swipe-cell Slots

| 插槽 | 说明 |
| --- | --- |
| left | 左侧操作 |
| default | 主内容 |
| right | 右侧操作 |

### m-swipe-cell Methods

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| close | `() => void` | 平滑收回已展开操作区 |


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '原生触摸与方向锁；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '原生触摸手势；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '指针拖拽与快捷按钮，限制在手机屏内' }
]" />

原生使用触摸位移和方向锁，浏览器使用指针拖拽与辅助按钮。异步确认在手机屏内展示，不执行真实删除，确认后模拟延迟并归位；切页与重置清理延迟任务。
