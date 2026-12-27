---
title: Tabs 标签页
description: "`m-tabs` 通过 options 数据展示标签，业务面板内容由外部按选中值渲染。"
component: tabs
---

# Tabs 标签页

`m-tabs` 通过 options 数据展示标签，业务面板内容由外部按选中值渲染。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础均分

默认 line 形态，标签均分可用宽度。

<DemoCard scene-id="tabs-basic" title="基础均分">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('recommend');
const options = [{ label: '推荐', value: 'recommend' }, { label: '关注', value: 'following' }, { label: '最新', value: 'latest' }];
</script>
<template>
  <m-tabs v-model="active" :options="options" />
  <view>当前面板：{{ active }}</view>
</template>
```

</DemoCard>

### 横向滚动

scrollable 开启后选中项自动居中。

<DemoCard scene-id="tabs-scrollable" title="横向滚动">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref(0);
const options = Array.from({ length: 10 }, (_, i) => ({ label: `标签 ${i + 1}`, value: i }));
</script>
<template>
  <m-tabs v-model="active" :options="options" scrollable />
  <view>当前面板：标签 {{ active + 1 }}</view>
</template>
```

</DemoCard>

### 胶囊形态

variant=pill 改变选中样式，选中面板同步更新。

<DemoCard scene-id="tabs-variant" title="胶囊形态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('recommend');
const options = [{ label: '推荐', value: 'recommend' }, { label: '关注', value: 'following' }, { label: '最新', value: 'latest' }];
</script>
<template>
  <m-tabs v-model="active" :options="options" variant="pill" />
  <view>当前面板：{{ active }}</view>
</template>
```

</DemoCard>

## API

### m-tabs Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number` | `''` | 当前选中值，配合 v-model |
| options | `MTabOption[]` | `[]` | 选项数组 |
| variant | `'line' \| 'pill'` | `'line'` | 视觉形态 |
| scrollable | `boolean` | `false` | 标签支持水平滚动与激活项居中 |
| bordered | `boolean` | `true` | 显示边框 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-tabs Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: MTabValue) => void` | 可用且不同的选中值 |
| change | `(payload: { value: MTabValue; option: MTabOption }) => void` | 选中值改变 |

### m-tabs Slots

无。

### m-tabs Expose

无公开实例方法。

### MTabOption（标签数据）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| label | `string` | 必填，标签文案 |
| value | `string \| number` | 必填，选中值 |
| badge | `string \| number` | 可选，徽标文本 |
| dot | `boolean` | 可选，红点 |
| disabled | `boolean` | 可选，禁用 |

m-tab 未实现，不存在独立的 Props / Events / Slots。面板内容由业务根据 modelValue 渲染。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

当前没有 m-tab 子组件或面板插槽；浏览器用 HTML 标签条与真实水平滚动适配，原生则使用 scroll-view 和 uni 节点测量。自动居中只滚动标签条，不滚动正文。MTabValue 为 string | number。
