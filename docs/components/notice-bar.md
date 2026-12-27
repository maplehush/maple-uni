---
title: NoticeBar 通知栏
description: "`m-notice-bar` 提供语义主题、关闭入口、箭头提示与多行正文。"
component: notice-bar
---

# NoticeBar 通知栏

`m-notice-bar` 提供语义主题、关闭入口、箭头提示与多行正文。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 通知语义

warning / primary / success / danger。

<DemoCard scene-id="notice-bar-theme" title="通知语义">

```vue
<template>
  <m-notice-bar theme="warning" content="warning 通知内容" />
  <m-notice-bar theme="primary" content="primary 通知内容" />
  <m-notice-bar theme="success" content="success 通知内容" />
  <m-notice-bar theme="danger" content="danger 通知内容" />
</template>
```

</DemoCard>

### 关闭与跳转提示

关闭后通过 key 重建恢复显示；isLink 仅显示箭头，不自动路由。

<DemoCard scene-id="notice-bar-closable" title="关闭与跳转提示">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const key = ref(0);
const result = ref('');
</script>
<template>
  <m-notice-bar :key="key" content="这条通知可以关闭" closable />
  <m-button @click="key++">恢复显示</m-button>
  <m-notice-bar content="查看详情" is-link @click="result = '点击了详情'" />
  <m-text :text="result" />
</template>
```

</DemoCard>

### 多行换行

wrapable 关闭单行省略，按容器宽度自然换行。

<DemoCard scene-id="notice-bar-wrap" title="多行换行">

```vue
<template>
  <m-notice-bar content="这是一段较长的通知内容，开启 wrapable 后可自然换行，适用于需要完整展示的重要说明。" wrapable />
</template>
```

</DemoCard>

## API

### m-notice-bar Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| content | `string` | `''` | 提示正文 |
| theme | `MNoticeBarTheme` | `'warning'` | 语义或表面主题，详见场景枚举 |
| icon | `string` | `'volume-2'` | 自定义图标名，留空使用主题图标 |
| wrapable | `boolean` | `false` | 通知正文可换行 |
| closable | `boolean` | `false` | 显示关闭按钮或关闭入口 |
| isLink | `boolean` | `false` | 显示右箭头；不自动路由 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-notice-bar Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 点击触发 |
| close | `() => void` | 关闭通知或弹层 |

### m-notice-bar Slots

| 插槽 | 说明 |
| --- | --- |
| default | content 为空时的正文 |

### m-notice-bar Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用实际组件。closable 与 isLink 同时为 true 时，关闭按钮优先；close 停止 click 冒泡。组件没有 show/v-model 参数，内部关闭状态需重建恢复。
