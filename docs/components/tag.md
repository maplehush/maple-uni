---
title: Tag 标签
description: "`m-tag` 以语义主题、视觉形态、尺寸和可关闭行为标记内容。"
component: tag
---

# Tag 标签

`m-tag` 以语义主题、视觉形态、尺寸和可关闭行为标记内容。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 语义主题

theme 支持五种语义色，各自独立展示。

<DemoCard scene-id="tag-theme" title="语义主题">

```vue
<template>
  <m-tag theme="default">默认</m-tag>
  <m-tag theme="primary">主色</m-tag>
  <m-tag theme="success">成功</m-tag>
  <m-tag theme="warning">警告</m-tag>
  <m-tag theme="danger">危险</m-tag>
</template>
```

</DemoCard>

### 视觉形态

真实枚举为 light / solid / outline，不是 outlined。

<DemoCard scene-id="tag-variant" title="视觉形态">

```vue
<template>
  <m-tag theme="primary" variant="light">浅色</m-tag>
  <m-tag theme="primary" variant="solid">实心</m-tag>
  <m-tag theme="primary" variant="outline">描边</m-tag>
</template>
```

</DemoCard>

### 尺寸

small / medium / large 单独控制尺寸。

<DemoCard scene-id="tag-size" title="尺寸">

```vue
<template>
  <m-tag size="small" theme="primary">小号</m-tag>
  <m-tag size="medium" theme="primary">中号</m-tag>
  <m-tag size="large" theme="primary">大号</m-tag>
</template>
```

</DemoCard>

### 可关闭标签

close 事件不自动移除标签，交由业务控制。

<DemoCard scene-id="tag-closable" title="可关闭标签">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const visible = ref(true);
</script>
<template>
  <m-tag v-if="visible" theme="primary" closable @close="visible = false">可关闭标签</m-tag>
  <m-button @click="visible = true">恢复标签</m-button>
</template>
```

</DemoCard>

## API

### m-tag Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| theme | `MTagTheme` | `'default'` | 语义主题：default / primary / success / warning / danger |
| variant | `MTagVariant` | `'light'` | light / solid / outline（描边值不带 d） |
| size | `MTagSize` | `'medium'` | small / medium / large |
| round | `boolean` | `false` | 使用全圆角 |
| closable | `boolean` | `false` | 显示关闭入口，需业务移除标签 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-tag Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 点击标签主体 |
| close | `() => void` | 点击关闭图标，停止 click 冒泡 |

### m-tag Slots

| 插槽 | 说明 |
| --- | --- |
| default | 标签内容 |

### m-tag Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用实际组件。移除标签后可点击恢复标签，也可使用手机顶部重置恢复初始状态。round 仅控制全圆角，与 size、variant 独立。
