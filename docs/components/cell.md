---
title: Cell 单元格
description: "`m-cell-group` 与 `m-cell` 组合展示标题、值、描述和操作区。"
component: cell
---

# Cell 单元格

`m-cell-group` 与 `m-cell` 组合展示标题、值、描述和操作区。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础通栏

isLink 显示右箭头，不自动执行路由。

<DemoCard scene-id="cell-basic" title="基础通栏">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const result = ref('');
</script>
<template>
  <m-cell-group>
    <m-cell title="标题" value="内容" />
    <m-cell title="带描述" description="辅助说明信息" value="详情" />
    <m-cell title="可点击项" value="查看" is-link @click="result = '点击了可点击项'" />
  </m-cell-group>
  <m-text :text="result" />
</template>
```

</DemoCard>

### 圆角卡片分组

inset 配置在父分组上。

<DemoCard scene-id="cell-inset" title="圆角卡片分组">

```vue
<template>
  <m-cell-group title="账户设置" inset>
    <m-cell title="个人资料" value="已完善" is-link />
    <m-cell title="安全设置" value="已开启" is-link />
  </m-cell-group>
</template>
```

</DemoCard>

### 自定义插槽

icon 与 title 插槽分别位于左侧，默认插槽在右侧；对应属性非空时优先显示属性。

<DemoCard scene-id="cell-slots" title="自定义插槽">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const enabled = ref(true);
</script>
<template>
  <m-cell-group>
    <m-cell title="消息通知">
      <template #icon><m-icon name="bell" color="var(--m-primary-color)" /></template>
      <m-switch v-model="enabled" size="small" @click.stop />
    </m-cell>
    <m-cell><template #title><text>自定义标题</text></template><text>右侧插槽</text></m-cell>
  </m-cell-group>
</template>
```

</DemoCard>

## API

### m-cell-group Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | `string` | `''` | 标题文案 |
| inset | `boolean` | `false` | 圆角内嵌卡片风格 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-cell-group Events

无。

### m-cell-group Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-cell 子项 |

### m-cell-group Expose

无公开实例方法。

### m-cell Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | `string` | `''` | 标题文案 |
| value | `string \| number` | `''` | 右侧显示值 |
| description | `string` | `''` | 左侧辅助说明 |
| icon | `string` | `''` | 图标名称 |
| isLink | `boolean` | `false` | 显示右箭头及点击反馈样式，不自动路由 |
| clickable | `boolean` | `false` | 点击反馈样式；click 事件不受此项限制 |
| bordered | `boolean` | `true` | 显示边框；Grid 有 gutter 时不显示分隔边框 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-cell Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 点击任意单元格时触发，不受 clickable/isLink 限制 |

### m-cell Slots

| 插槽 | 说明 |
| --- | --- |
| icon | icon 为空时的左图标 |
| title | title 为空时的标题 |
| default | 右侧值之后、箭头之前的内容 |

### m-cell Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用实际组件，开关操作停止 click 冒泡。clickable 与 isLink 控制反馈样式，组件始终可发出 click 事件。value 与默认插槽可同时显示，不存在名为 right 的插槽。
