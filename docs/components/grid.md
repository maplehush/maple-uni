---
title: Grid 宫格
description: "`m-grid` 与 `m-grid-item` 组合展示入口网格、图标及角标。默认列数为 4。"
component: grid
---

# Grid 宫格

`m-grid` 与 `m-grid-item` 组合展示入口网格、图标及角标。默认列数为 4。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础三列

显式传 column=3 展示三列布局。

<DemoCard scene-id="grid-basic" title="基础三列">

```vue
<template>
  <m-grid :column="3">
    <m-grid-item text="首页" icon="house" />
    <m-grid-item text="探索" icon="compass" />
    <m-grid-item text="收藏" icon="star" />
  </m-grid>
</template>
```

</DemoCard>

### 自定义四列

通过 column 设定列数；gutter 单位为 rpx。

<DemoCard scene-id="grid-column" title="自定义四列">

```vue
<template>
  <m-grid :column="4">
    <m-grid-item v-for="n in 8" :key="n" :text="`入口 ${n}`" icon="layout-grid" />
  </m-grid>
</template>
```

</DemoCard>

### 角标与红点

角标配置在子组件；点击事件由业务处理。

<DemoCard scene-id="grid-badge" title="角标与红点">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const result = ref('');
</script>
<template>
  <m-grid :column="3">
    <m-grid-item text="消息" icon="message-circle" :badge="120" @click="result = '消息'" />
    <m-grid-item text="通知" icon="bell" dot @click="result = '通知'" />
    <m-grid-item text="收藏" icon="star" :badge="8" @click="result = '收藏'" />
  </m-grid>
  <m-text :text="`最近点击：${result}`" />
</template>
```

</DemoCard>

## API

### m-grid Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| column | `number` | `4` | 宫格列数，最小 1，默认 4 |
| gutter | `number` | `0` | 间距，单位 rpx |
| bordered | `boolean` | `true` | 显示边框；Grid 有 gutter 时不显示分隔边框 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-grid Events

无。

### m-grid Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-grid-item 子项 |

### m-grid Expose

无公开实例方法。

### m-grid-item Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | `string` | `''` | 显示文案 |
| icon | `string` | `''` | 图标名称 |
| iconColor | `string` | `''` | 图标颜色，留空使用主色 |
| badge | `string \| number` | `''` | 角标内容 |
| dot | `boolean` | `false` | 角标红点 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-grid-item Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 点击当前项 |

### m-grid-item Slots

| 插槽 | 说明 |
| --- | --- |
| default | 覆盖默认图标、角标和文案 |

### m-grid-item Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用父子组件。column 最小为 1；有 gutter 时子项使用卡片样式，父子边框分隔关闭。组件只发出 click，不自动路由。
