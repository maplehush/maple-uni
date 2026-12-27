---
title: SideBar 侧边栏
description: "`m-side-bar` 与 `m-side-bar-item` 提供受控菜单选择；内容滚动联动由业务实现。"
component: side-bar
---

# SideBar 侧边栏

`m-side-bar` 与 `m-side-bar-item` 提供受控菜单选择；内容滚动联动由业务实现。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 菜单联动

父 change 返回值，业务可用该值定位右侧内容。

<DemoCard scene-id="side-bar-basic" title="菜单联动">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('1');
</script>
<template>
  <view style="display: flex; height: 520rpx">
    <m-side-bar v-model="active" width="156rpx">
      <m-side-bar-item value="1" label="推荐" /><m-side-bar-item value="2" label="数码" />
    </m-side-bar>
    <scroll-view scroll-y :scroll-into-view="`group-${active}`" scroll-with-animation style="height: 100%; flex: 1">
      <view id="group-1" style="height: 600rpx">推荐内容</view>
      <view id="group-2" style="height: 600rpx">数码内容</view>
    </scroll-view>
  </view>
</template>
```

</DemoCard>

### 徽标与红点

badge 与 dot 配置在子项上。

<DemoCard scene-id="side-bar-badge" title="徽标与红点">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('1');
</script>
<template>
  <m-side-bar v-model="active">
    <m-side-bar-item value="1" label="推荐" dot />
    <m-side-bar-item value="2" label="数码" :badge="8" />
    <m-side-bar-item value="3" label="家居" />
  </m-side-bar>
</template>
```

</DemoCard>

## API

### m-side-bar Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number` | `0` | 当前选中值，配合 v-model |
| width | `string \| number` | `'180rpx'` | 侧栏宽度，数字单位 rpx |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-side-bar Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: string \| number) => void` | 可用且不同的选中值 |
| change | `(value: string \| number) => void` | 选中值变化 |

### m-side-bar Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-side-bar-item 子项 |

### m-side-bar Expose

无公开实例方法。

### m-side-bar-item Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| value | `string \| number` | `必填` | 当前项唯一值 |
| label | `string` | `必填` | 显示文案 |
| badge | `string \| number` | `''` | 徽标内容 |
| dot | `boolean` | `false` | 显示红点 |
| disabled | `boolean` | `false` | 禁用交互 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-side-bar-item Events

无。

### m-side-bar-item Slots

无。

### m-side-bar-item Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器以左右分栏和真实的局部滚动容器模拟联动，点击菜单平滑定位分组，滚动内容时同步高亮；不调用 document 的滚动方法。原生父组件仅管理菜单选择，不自动控制业务内容滚动。SideBarItem 的 value 与 label 必填，没有插槽或独立事件。
