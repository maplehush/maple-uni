---
title: ScrollList 滚动列表
description: "`m-scroll-list` 默认纵向滚动，只有 horizontal 模式可展示底部联动指示条。"
component: scroll-list
---

# ScrollList 滚动列表

`m-scroll-list` 默认纵向滚动，只有 horizontal 模式可展示底部联动指示条。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 纵向滚动（默认）

默认 direction=vertical；height 控制纵向视口，默认 360rpx。

<DemoCard scene-id="scroll-list-vertical" title="纵向滚动（默认）">

```vue
<template>
  <m-scroll-list height="400rpx">
    <view v-for="n in 8" :key="n" style="height: 96rpx">纵向列表条目 #{{ n }}</view>
  </m-scroll-list>
</template>
```

</DemoCard>

### 横向滚动与指示条

横向内容超出时可滑动，底部滑块同步位置。

<DemoCard scene-id="scroll-list-horizontal" title="横向滚动与指示条">

```vue
<template>
  <m-scroll-list direction="horizontal">
    <view v-for="n in 8" :key="n" style="flex-shrink: 0; width: 220rpx; height: 200rpx">卡片 {{ n }}</view>
  </m-scroll-list>
</template>
```

</DemoCard>

### 隐藏指示条

indicator=false 关闭横向底部指示条。

<DemoCard scene-id="scroll-list-no-indicator" title="隐藏指示条">

```vue
<template>
  <m-scroll-list direction="horizontal" :indicator="false">
    <view v-for="tag in ['推荐', '科技', '设计', '效率', '开源', '摄影']" :key="tag" style="flex-shrink: 0; padding: 16rpx 32rpx">{{ tag }}</view>
  </m-scroll-list>
</template>
```

</DemoCard>

## API

### m-scroll-list Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| direction | `'vertical' \| 'horizontal'` | `'vertical'` | 滚动方向，默认 vertical |
| height | `string \| number` | `'360rpx'` | 纵向或嵌入式容器高度，数字默认 rpx |
| indicator | `boolean` | `true` | 仅 horizontal 时显示底部指示条 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-scroll-list Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| scroll | `(event: unknown) => void` | 透传原生 scroll-view 滚动事件 |

### m-scroll-list Slots

| 插槽 | 说明 |
| --- | --- |
| default | 滚动内容 |

### m-scroll-list Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

原生使用 scroll-view；浏览器演示使用真实局部 overflow 容器，横向滑块按实际 scrollWidth/clientWidth 比例移动。各区域设有滚动边界，避免带动正文。纵向即使 indicator=true 也不会渲染指示条。
