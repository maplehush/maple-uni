---
title: BackTop 返回顶部
description: "`m-back-top` 默认 primary 主题、圆形；传入非空 text 后变为胶囊。"
component: back-top
---

# BackTop 返回顶部

`m-back-top` 默认 primary 主题、圆形；传入非空 text 后变为胶囊。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 主题

默认 primary，可选 light 白卡和 dark 深色。

<DemoCard scene-id="back-top-theme" title="主题">

```vue
<template>
  <m-back-top :scroll-top="200" />
  <m-back-top :scroll-top="200" theme="light" right="160rpx" />
</template>
```

</DemoCard>

### 形状

不传 text 为圆形，传 text 为胶囊；没有 shape 参数。

<DemoCard scene-id="back-top-shape" title="形状">

```vue
<template>
  <m-back-top :scroll-top="200" />
  <m-back-top :scroll-top="200" text="顶部" right="160rpx" />
</template>
```

</DemoCard>

### 局部滚动回顶

fixed=false 后由业务处理 click，组件不会调用原生页面回顶。

<DemoCard scene-id="back-top-scroll" title="局部滚动回顶">

```vue
<script setup lang="ts">
import { nextTick, ref } from 'vue';
const top = ref(0);
const target = ref(0);
async function back() { target.value = top.value; await nextTick(); target.value = 0; }
</script>
<template>
  <view style="position: relative">
    <scroll-view scroll-y :scroll-top="target" scroll-with-animation style="height: 560rpx" @scroll="top = $event.detail.scrollTop">
      <view v-for="i in 20" :key="i" style="height: 96rpx">回顶列表 {{ i }}</view>
    </scroll-view>
    <m-back-top :scroll-top="top" :visibility-height="120" :fixed="false" :auto-back-top="false" right="24rpx" bottom="24rpx" @click="back" />
  </view>
</template>
```

</DemoCard>

## API

### m-back-top Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| scrollTop | `number` | `0` | 当前滚动距离，px |
| visibilityHeight | `number` | `200` | 显示阈值，px，达到阈值即显示 |
| theme | `'light' \| 'primary' \| 'dark'` | `'primary'` | 视觉主题 |
| icon | `string` | `'arrow-up'` | 图标名称 |
| text | `string` | `''` | 按钮文案，非空时为胶囊形 |
| fixed | `boolean` | `true` | true 固定页面；false 绝对定位于最近定位祖先 |
| autoBackTop | `boolean` | `true` | fixed 与此项同时为 true 时调用 uni.pageScrollTo |
| right | `string \| number` | `'32rpx'` | 距右侧距离，数字单位 rpx |
| bottom | `string \| number` | `'120rpx'` | 距底部距离，数字单位 rpx |
| transition | `MTransitionName` | `'zoom'` | 显隐过渡名 |
| duration | `number` | `300` | 自动回顶时长，ms；显隐过渡固定为 220ms |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-back-top Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `() => void` | 点击回顶，300ms 内重复点击被拦截 |

### m-back-top Slots

无。

### m-back-top Expose

无公开实例方法。

### 类型补充

MBackTopTheme 为 light / primary / dark；transition 使用 MTransitionName 的九种预设。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器主题/形状演示使用非固定定位；局部滚动区高 280px，达到 120px 后显示回顶按钮，点击仅滚动该区。原生 fixed=true 且 autoBackTop=true 时才调用 uni.pageScrollTo；duration 控制页面滚动，显隐过渡固定 220ms。
