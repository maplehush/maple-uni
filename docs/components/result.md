---
title: Result 结果页
description: "`m-result` 展示结果状态与业务操作区；原生主题为 default / success / warning / error。"
component: result
---

# Result 结果页

`m-result` 展示结果状态与业务操作区；原生主题为 default / success / warning / error。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 结果状态

info 使用 default 主题；waiting 使用自定义图标，不是原生 theme 枚举。

<DemoCard scene-id="result-status" title="结果状态">

```vue
<template>
  <m-result theme="success" title="操作成功" />
  <m-result theme="error" title="操作失败" />
  <m-result theme="warning" title="请注意" />
  <m-result theme="default" icon="info" title="提示信息" />
  <m-result theme="default" title="正在等待"><template #image><m-icon name="loader-circle" spin size="80rpx" /></template></m-result>
</template>
```

</DemoCard>

### 操作按钮

默认插槽提供主次操作，业务自行处理按钮事件。

<DemoCard scene-id="result-actions" title="操作按钮">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const result = ref('');
</script>
<template>
  <m-result theme="success" title="操作成功" description="可继续操作或返回">
    <m-button color="primary" @click="result = '继续操作'">继续操作</m-button>
    <m-button @click="result = '返回'">返回</m-button>
  </m-result>
  <m-text :text="result" />
</template>
```

</DemoCard>

## API

### m-result Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| theme | `MResultTheme` | `'default'` | 语义或表面主题，详见场景枚举 |
| icon | `string` | `''` | 自定义图标名，留空使用主题图标 |
| title | `string` | `''` | 提示标题或弹层标题 |
| description | `string` | `''` | 副标题或顶部说明 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-result Events

无。

### m-result Slots

| 插槽 | 说明 |
| --- | --- |
| image | 替换默认主题图标 |
| default | 底部操作区域 |

### m-result Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用真实组件。Result 没有 status 参数、内置等待流程或独立事件；图标、文案与操作由业务配置。
