---
title: Collapse 折叠面板
description: "`m-collapse` 配合 `m-collapse-item` 控制多项展开、手风琴和禁用面板。"
component: collapse
---

# Collapse 折叠面板

`m-collapse` 配合 `m-collapse-item` 控制多项展开、手风琴和禁用面板。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 多项展开

非手风琴模式使用 name 数组，value 作为右侧副文案。

<DemoCard scene-id="collapse-basic" title="多项展开">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref<string[]>(['one']);
</script>
<template>
  <m-collapse v-model="active">
    <m-collapse-item name="one" title="第一项" value="查看详情">第一项的详细内容</m-collapse-item>
    <m-collapse-item name="two" title="第二项" value="展开说明">第二项的说明内容</m-collapse-item>
  </m-collapse>
</template>
```

</DemoCard>

### 手风琴

accordion=true 使用单一 name 值，全部关闭时为字符串空值。

<DemoCard scene-id="collapse-accordion" title="手风琴">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref<string | number>('one');
</script>
<template>
  <m-collapse v-model="active" accordion>
    <m-collapse-item name="one" title="第一项">第一项内容</m-collapse-item>
    <m-collapse-item name="two" title="第二项">第二项内容</m-collapse-item>
  </m-collapse>
</template>
```

</DemoCard>

### 禁用面板

禁用项拦截点击，显示禁用灰态。

<DemoCard scene-id="collapse-disabled" title="禁用面板">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref<string[]>([]);
</script>
<template>
  <m-collapse v-model="active">
    <m-collapse-item name="disabled" title="禁用面板" value="暂不可用" disabled>禁用内容</m-collapse-item>
    <m-collapse-item name="enabled" title="可用面板">可正常展开</m-collapse-item>
  </m-collapse>
</template>
```

</DemoCard>

## API

### m-collapse Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `MCollapseModelValue` | `[]` | 多选数组或手风琴单值，配合 v-model |
| accordion | `boolean` | `false` | 单项互斥展开 |
| bordered | `boolean` | `true` | 显示外边框 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-collapse Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: MCollapseModelValue) => void` | 更新选中项 |
| change | `(value: MCollapseModelValue) => void` | 展开状态改变 |

### m-collapse Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-collapse-item 子项 |

### m-collapse Expose

无公开实例方法。

### m-collapse-item Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| name | `string \| number` | `必填` | 唯一面板标识，必填 |
| title | `string` | `''` | 面板标题 |
| value | `string` | `''` | 右侧副文案 |
| disabled | `boolean` | `false` | 禁用面板点击交互 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-collapse-item Events

无。

### m-collapse-item Slots

| 插槽 | 说明 |
| --- | --- |
| default | 面板正文内容 |

### m-collapse-item Expose

无公开实例方法。

### 值类型

`MCollapseValue = string | number`；`MCollapseModelValue = MCollapseValue | MCollapseValue[]`。默认 modelValue 为 []；手风琴关闭当前项时发出空字符串，多选模式发出数组。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

微信和支付宝组件使用 SelectorQuery 测量正文高度，再以 height 过渡展开。浏览器使用 CSS grid 动画适配，不依赖原生测量，绑定值和禁用规则与原生一致。name 应保持唯一，item 本身没有 change 事件，状态由父组件统一发出。
