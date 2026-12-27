---
title: Avatar 头像
description: "`m-avatar` 支持图片、文字和图标兜底；`m-avatar-group` 合并在本页说明。"
component: avatar
---

# Avatar 头像

`m-avatar` 支持图片、文字和图标兜底；`m-avatar-group` 合并在本页说明。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 尺寸

small / medium / large 分别为 64 / 84 / 108rpx，也可指定数字或带单位字符串。

<DemoCard scene-id="avatar-size" title="尺寸">

```vue
<template>
  <m-avatar text="枫" size="small" />
  <m-avatar text="枫" size="medium" />
  <m-avatar text="枫" size="large" />
</template>
```

</DemoCard>

### 形状

shape 为 circle 或 square。

<DemoCard scene-id="avatar-shape" title="形状">

```vue
<template>
  <m-avatar text="圆" shape="circle" />
  <m-avatar text="方" shape="square" />
</template>
```

</DemoCard>

### 图片与兜底

图片失败时优先 text，再回退 icon；src 改变后会重新尝试图片。

<DemoCard scene-id="avatar-fallback" title="图片与兜底">

```vue
<template>
  <m-avatar src="/static/demo/portrait.jpg" text="枫" />
  <m-avatar src="/static/demo/missing.jpg" text="枫" />
  <m-avatar icon="user" />
</template>
```

</DemoCard>

### 头像组

max 限制可见头像人数，溢出人数另显示 +N，cascading 控制重叠层级。

<DemoCard scene-id="avatar-group" title="头像组">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const max = ref(3);
const cascading = ref<'right-up' | 'left-up'>('right-up');
const items = [{ src: '/static/demo/portrait.jpg' }, { text: '枫' }, { icon: 'user' }, { text: '林' }, { text: '云' }, { text: '月' }];
</script>
<template>
  <m-avatar-group :items="items" :max="max" :cascading="cascading" />
  <m-button @click="cascading = cascading === 'right-up' ? 'left-up' : 'right-up'">切换叠放方向</m-button>
  <m-button :disabled="max <= 1" @click="max--">减少上限</m-button>
  <m-button :disabled="max >= items.length" @click="max++">增加上限</m-button>
</template>
```

</DemoCard>

## API

### m-avatar Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| src | `string` | `''` | 图片路径 |
| text | `string` | `''` | 图片不可用时的文字兜底 |
| icon | `string` | `'user'` | 图片不可用且 text 为空时的图标 |
| size | `MAvatarSize` | `'medium'` | 尺寸；预设或显式单位见下文 |
| shape | `'circle' \| 'square'` | `'circle'` | circle / square |
| background | `string` | `''` | 头像背景色 |
| color | `string` | `''` | 颜色覆盖 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-avatar Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 点击头像 |

### m-avatar Slots

无。

### m-avatar Expose

无公开实例方法。

### m-avatar-group Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| items | `MAvatarGroupItem[]` | `[]` | 头像数据数组 |
| max | `number` | `4` | 头像显示上限；小于等于 0 时显示全部 |
| size | `MAvatarSize` | `'medium'` | 尺寸；预设或显式单位见下文 |
| offset | `number` | `18` | 头像重叠间距，单位 rpx |
| cascading | `MAvatarCascading` | `'right-up'` | 叠放层级：right-up / left-up |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-avatar-group Events

无。

### m-avatar-group Slots

无。

### m-avatar-group Expose

无公开实例方法。

### 头像类型

`MAvatarSize = 'small' | 'medium' | 'large' | number | string`。数字与无单位字符串默认使用 rpx。

`MAvatarGroupItem` 的 `src?: string`、`text?: string`、`icon?: string` 均可选；组内每项沿用父 size，暂不提供 shape/background/color 的逐项配置。`MAvatarCascading = 'right-up' | 'left-up'`，仅影响 z-index，不改变数组顺序。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

静态图片路径需替换为项目实际资源。浏览器使用 img 适配原生 image，并以错误事件演示裂图兜底；尺寸和重叠间距按 2:1 换算。头像组不提供插槽或 select 事件，items 字段仅有 src/text/icon。没有独立 avatar-group 文档路由。
