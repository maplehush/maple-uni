---
title: TabBar 底部导航
description: "`m-tabbar` 支持 items 数据与 m-tabbar-item 子项两种写法。"
component: tabbar
---

# TabBar 底部导航

`m-tabbar` 支持 items 数据与 m-tabbar-item 子项两种写法。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础切换

演示卡内设置 fixed=false，避免固定底栏影响其他场景。

<DemoCard scene-id="tabbar-basic" title="基础切换">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('home');
const items = [{ value: 'home', label: '首页', icon: 'house' }, { value: 'messages', label: '消息', icon: 'message-circle' }, { value: 'profile', label: '我的', icon: 'user' }];
</script>
<template>
  <m-tabbar v-model="active" :items="items" :fixed="false" :safe-area-inset-bottom="false" />
  <m-text :text="`当前页面：${active}`" />
</template>
```

</DemoCard>

### 徽标与红点

子项提供 dot 和 badge，数字 120 按 Badge 默认最大值显示 99+。

<DemoCard scene-id="tabbar-badge" title="徽标与红点">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('home');
</script>
<template>
  <m-tabbar v-model="active" :fixed="false" :safe-area-inset-bottom="false">
    <m-tabbar-item value="home" label="首页" icon="house" dot />
    <m-tabbar-item value="messages" label="消息" icon="message-circle" :badge="120" />
    <m-tabbar-item value="profile" label="我的" icon="user" />
  </m-tabbar>
</template>
```

</DemoCard>

### 激活颜色

activeColor 与 inactiveColor 分别设置选中和未选中颜色。

<DemoCard scene-id="tabbar-color" title="激活颜色">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const active = ref('home');
</script>
<template>
  <m-tabbar v-model="active" :fixed="false" active-color="#722ed1" inactive-color="#71717a">
    <m-tabbar-item value="home" label="首页" icon="house" />
    <m-tabbar-item value="profile" label="我的" icon="user" />
  </m-tabbar>
</template>
```

</DemoCard>

## API

### m-tabbar Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number` | `''` | 当前选中值，配合 v-model |
| items | `MTabbarItem[]` | `[]` | 数据项数组；非空时优先于默认插槽 |
| variant | `'default' \| 'floating' \| 'glass'` | `'default'` | 视觉形态 |
| activeColor | `string` | `''` | 激活项颜色 |
| inactiveColor | `string` | `''` | 未激活项颜色 |
| fixed | `boolean` | `true` | 固定定位 |
| placeholder | `boolean` | `true` | 固定时保留占位 |
| safeAreaInsetBottom | `boolean` | `true` | 预留底部安全区 |
| bordered | `boolean` | `true` | 显示边框 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-tabbar Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: MTabbarValue) => void` | 选中值更新 |
| change | `(payload: { value: MTabbarValue; item?: MTabbarItem }) => void` | 选中不同项 |
| reclick | `(payload: { value: MTabbarValue; item?: MTabbarItem }) => void` | 再次点击当前项 |

### m-tabbar Slots

| 插槽 | 说明 |
| --- | --- |
| default | items 为空时渲染 m-tabbar-item |

### m-tabbar Expose

无公开实例方法。

### m-tabbar-item Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| value | `string \| number` | `必填` | 当前项唯一值 |
| label | `string` | `''` | 显示文案 |
| icon | `string` | `''` | 图标名称 |
| badge | `string \| number` | `''` | 徽标内容 |
| dot | `boolean` | `false` | 显示红点 |
| disabled | `boolean` | `false` | 禁用交互 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-tabbar-item Events

无。

### m-tabbar-item Slots

| 插槽 | 说明 |
| --- | --- |
| default | 标签文案，覆盖 label |
| icon | 作用域 { active: boolean }，覆盖默认图标 |

### m-tabbar-item Expose

无公开实例方法。

### MTabbarItem（items 数据）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| value | `string \| number` | 必填，唯一值 |
| label | `string` | 必填，显示文案 |
| icon | `string` | 必填，图标名 |
| badge | `string \| number` | 可选，徽标 |
| dot | `boolean` | 可选，红点 |
| disabled | `boolean` | 可选，禁用 |

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

MTabbarValue 为 string | number。浏览器直接复用真实组件，以嵌入式布局显示，不执行页面路由；change 后的页面跳转由业务处理。variant 支持 default / floating / glass。
