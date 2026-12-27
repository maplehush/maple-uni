---
title: Popover 气泡
description: "`m-popover` 提供方位、明暗表面与操作列表，默认插槽为触发区域。"
component: popover
---

# Popover 气泡

`m-popover` 提供方位、明暗表面与操作列表，默认插槽为触发区域。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 气泡方位

支持 top/bottom/left/right 以及各自的 start/end 变体。

<DemoCard scene-id="popover-placement" title="气泡方位">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-popover v-model:show="show" placement="top" content="这是一条气泡提示"><m-button>打开方位气泡</m-button></m-popover>
</template>
```

</DemoCard>

### 明暗质感

theme 为 dark 或 light。

<DemoCard scene-id="popover-theme" title="明暗质感">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-popover v-model:show="show" theme="light" content="浅色气泡"><m-button>打开主题气泡</m-button></m-popover>
</template>
```

</DemoCard>

### 图标操作菜单

actions 非空时优先于 content 插槽；disabled 项不响应。

<DemoCard scene-id="popover-actions" title="图标操作菜单">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const actions = [{ label: '复制', icon: 'copy' }, { label: '收藏', icon: 'star' }, { label: '不可用', icon: 'lock', disabled: true }];
const result = ref('');
</script>
<template>
  <m-popover v-model:show="show" :actions="actions" @select="result = $event.action.label"><m-button>打开操作气泡</m-button></m-popover>
  <m-text :text="result" />
</template>
```

</DemoCard>

## API

### m-popover Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| placement | `MPopoverPlacement` | `'bottom'` | 弹出位置 |
| theme | `MPopoverTheme` | `'dark'` | 语义或表面主题，详见场景枚举 |
| content | `string` | `''` | 提示正文 |
| actions | `MPopoverAction[]` | `[]` | 操作项列表 |
| showArrow | `boolean` | `true` | 显示气泡小箭头 |
| closeOnClickOutside | `boolean` | `true` | 点击外部区域关闭气泡 |

### m-popover Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| select | `(payload: { action: MPopoverAction; index: number }) => void` | 点击可用操作项 |

### m-popover Slots

| 插槽 | 说明 |
| --- | --- |
| default | 点击触发区域 |
| content | actions 为空时替换 content 文案 |

### m-popover Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器按触发点计算位置并限制在手机边界，点击屏内空白遮罩关闭。原生为触发容器内的绝对定位面板。MPopoverPlacement 为四方向及 -start/-end 变体；MPopoverAction 为 label:string、icon?:string、disabled?:boolean。
