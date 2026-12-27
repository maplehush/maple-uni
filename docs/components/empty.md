---
title: Empty 空状态
description: "`m-empty` 支持内置空状态图标、描述与操作插槽。"
component: empty
---

# Empty 空状态

`m-empty` 支持内置空状态图标、描述与操作插槽。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 内置预设

切换预设只改变默认图标，描述由业务明确传入。

<DemoCard scene-id="empty-preset" title="内置预设">

```vue
<template>
  <m-empty preset="default" description="暂无相关数据" />
  <m-empty preset="network" description="网络开小差了" />
  <m-empty preset="search" description="没有找到相关内容" />
</template>
```

</DemoCard>

### 自定义图标与描述

`icon` 优先于 preset 对应图标。

<DemoCard scene-id="empty-custom" title="自定义图标与描述">

```vue
<template>
  <m-empty icon="gift" description="暂时没有礼物，去发现更多惊喜吧" />
</template>
```

</DemoCard>

### 操作按钮

默认插槽可放置业务操作，点击反馈由业务实现。

<DemoCard scene-id="empty-action" title="操作按钮">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const result = ref('');
</script>
<template>
  <m-empty description="暂未加载内容"><m-button @click="result = '已触发重新加载'">重新加载</m-button></m-empty>
  <m-text :text="result" />
</template>
```

</DemoCard>

## API

### m-empty Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| preset | `'default' \| 'search' \| 'network'` | `'default'` | 内置预设 |
| icon | `string` | `''` | 图标名称 |
| description | `string` | `'暂无相关数据'` | 描述文案 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-empty Events

无。

### m-empty Slots

| 插槽 | 说明 |
| --- | --- |
| default | 底部操作区 |

### m-empty Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器复用实际组件，操作按钮仅给出屏内反馈。重新加载示例不发起真实请求。
