---
title: Fab 悬浮按钮
description: "`m-fab` 提供屏内悬浮按钮、快捷菜单与拖拽贴边。"
component: fab
---

# Fab 悬浮按钮

`m-fab` 提供屏内悬浮按钮、快捷菜单与拖拽贴边。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础悬浮按钮

无 actions 时点击发出 click 事件。

<DemoCard scene-id="fab-basic" title="基础悬浮按钮">

```vue
<template>
  <m-fab :draggable="false" @click="() => {}" />
</template>
```

</DemoCard>

### 快捷菜单

非空 actions 会让主按钮切换菜单，点击子项后自动收起。

<DemoCard scene-id="fab-actions" title="快捷菜单">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const result = ref('');
const actions = [{ label: '拍照', icon: 'camera' }, { label: '分享', icon: 'share-2' }];
</script>
<template>
  <m-fab :actions="actions" :draggable="false" @select="result = $event.action.label" />
  <m-text :text="result" />
</template>
```

</DemoCard>

### 拖拽吸附

draggable 与 magnetic 默认为 true，gap 为 px。

<DemoCard scene-id="fab-draggable" title="拖拽吸附">

```vue
<template>
  <m-fab draggable magnetic :gap="16" />
</template>
```

</DemoCard>

## API

### m-fab Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| icon | `string` | `'plus'` | 图标名称 |
| text | `string` | `''` | 按钮文案，非空时为胶囊形 |
| actions | `MFabAction[]` | `[]` | 快捷操作列表 |
| draggable | `boolean` | `true` | 是否可拖拽 |
| magnetic | `boolean` | `true` | 拖拽结束后贴边吸附 |
| gap | `number` | `16` | 距离窗口边缘的间距，px |
| zIndex | `number` | `96` | 层级 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-fab Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 点击主按钮；拖动结束后的点击被拦截 |
| select | `(payload: { action: MFabAction; index: number }) => void` | 选择快捷操作 |

### m-fab Slots

无。

### m-fab Expose

无公开实例方法。

### MFabAction

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| label | `string` | 操作文案，必填 |
| icon | `string` | 可选图标名 |

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器采用 Pointer Events、指针捕获和屏内坐标约束模拟拖拽与贴边；按钮固定在手机屏幕的右下角，不作用于外部正文。原生组件使用触摸事件、系统窗口尺寸与导航栏约束，需微信和支付宝真机核对。重置恢复基础模式并关闭菜单。
