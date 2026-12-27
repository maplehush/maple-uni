---
title: Navbar 导航栏
description: "安全区与胶囊避让效果以微信/支付宝小程序真机为准。`m-navbar` 提供标题、背景与自定义操作区。"
component: navbar
---

# Navbar 导航栏

安全区与胶囊避让效果以微信/支付宝小程序真机为准。`m-navbar` 提供标题、背景与自定义操作区。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 标准白底

浏览器使用中性标题栏，不绘制微信胶囊。

<DemoCard scene-id="navbar-basic" title="标准白底">

```vue
<template>
  <m-navbar title="页面标题" variant="solid" left-arrow />
</template>
```

</DemoCard>

### 背景样式

真实 variant 为 glass / solid / overlay；品牌色通过 background 与 titleColor 配置。

<DemoCard scene-id="navbar-variant" title="背景样式">

```vue
<template>
  <m-navbar title="品牌主色" variant="solid" :fixed="false" :safe-area-inset-top="false" background="var(--m-primary-color)" title-color="#fff" />
  <m-navbar title="深色模式" variant="solid" :fixed="false" :safe-area-inset-top="false" background="#18181b" title-color="#fff" />
</template>
```

</DemoCard>

### 自定义插槽

title 非空时不渲染 title 插槽，left/right 为自定义操作区。

<DemoCard scene-id="navbar-slots" title="自定义插槽">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const result = ref('');
</script>
<template>
  <m-navbar title="编辑内容" :fixed="false" :safe-area-inset-top="false">
    <template #left><m-link content="取消" @click="result = '取消'" /></template>
    <template #right><m-link content="保存" @click="result = '保存'" /></template>
  </m-navbar>
  <m-text :text="result" />
</template>
```

</DemoCard>

## API

### m-navbar Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | `string` | `''` | 标题文案 |
| subtitle | `string` | `''` | 副标题 |
| variant | `'glass' \| 'solid' \| 'overlay'` | `'glass'` | 视觉形态 |
| leftArrow | `boolean` | `false` | 显示返回箭头 |
| leftText | `string` | `''` | 左侧文字 |
| leftCapsule | `boolean` | `false` | 显示左侧返回/首页组合 |
| showHome | `boolean` | `true` | 左侧组合内显示首页按钮 |
| homeUrl | `string` | `'/pages/index/index'` | 首页路径 |
| titleAlign | `'center' \| 'left'` | `'center'` | 标题对齐 |
| fixed | `boolean` | `true` | 固定定位 |
| placeholder | `boolean` | `true` | 固定时保留占位 |
| bordered | `boolean` | `true` | 显示边框 |
| safeAreaInsetTop | `boolean` | `true` | 预留顶部安全区与胶囊右侧空间 |
| background | `string` | `''` | 背景样式 |
| titleColor | `string` | `''` | 标题及根节点颜色 |
| backTopTrigger | `'double' \| 'single' \| 'none'` | `'double'` | 标题栏点击回顶触发方式 |
| autoBackTop | `boolean` | `true` | 是否自动调用原生页面回顶 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-navbar Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| back | `() => void` | 点击返回，随后有历史栈时执行原生返回 |
| home | `() => void` | 点击首页，随后执行 switchTab，失败时 reLaunch |
| back-top | `() => void` | 触发回顶；autoBackTop 为 true 时执行页面滚动 |

### m-navbar Slots

| 插槽 | 说明 |
| --- | --- |
| left | 左侧操作 |
| title | title 为空时的中间区 |
| right | 右侧操作 |
| bottom | 导航栏底部扩展内容 |

### m-navbar Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器使用 HTML 适配层，只显示标题栏与操作反馈，不执行原生返回、首页路由或页面回顶。小程序通过 getNavMetrics 计算安全区与胶囊避让。示例中的内嵌导航使用 fixed=false；默认组件 fixed=true 且保留占位。
