---
title: Icon 图标
description: "`m-icon` 支持内置字体图标、自定义前缀和图片图标；内置名称以图标配置清单为准。"
component: icon
---

# Icon 图标

`m-icon` 支持内置字体图标、自定义前缀和图片图标；内置名称以图标配置清单为准。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 基础与语义色

通过 `name` 选择图标，`color` 支持设计 Token。

<DemoCard scene-id="icon-basic" title="基础与语义色">

```vue
<template>
  <m-icon name="house" color="var(--m-primary-color)" />
  <m-icon name="circle-check" color="var(--m-success-color)" />
  <m-icon name="triangle-alert" color="var(--m-warning-color)" />
  <m-icon name="circle-x" color="var(--m-danger-color)" />
</template>
```

</DemoCard>

### 尺寸规格

数值单位为 rpx；字符串可以显式带 px。

<DemoCard scene-id="icon-size" title="尺寸规格">

```vue
<template>
  <m-icon name="star" :size="32" />
  <m-icon name="star" :size="48" />
  <m-icon name="star" :size="64" />
</template>
```

</DemoCard>

### 旋转动效

`spin` 使用 CSS 动画持续旋转。

<DemoCard scene-id="icon-spin" title="旋转动效">

```vue
<template>
  <m-icon name="loader-circle" spin color="var(--m-primary-color)" />
</template>
```

</DemoCard>

### 全量图标检索

手机内置搜索框按名称与部分中文关键词筛选当前全部内置图标，点击可复制名称。业务中可通过事件负载取得名称：

<DemoCard scene-id="icon-gallery" title="全量图标检索">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const copied = ref('');
function copyIcon({ name }: { name: string }) {
  uni.setClipboardData({ data: name, success: () => { copied.value = name; } });
}
</script>
<template>
  <m-icon name="arrow-up" @click="copyIcon" />
  <m-text :text="`已复制图标名：${copied}`" />
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| name | `string` | `''` | 内置名称或图片路径 |
| size | `string \| number` | `'36rpx'` | 字号或图片宽高；数字默认 rpx |
| color | `string` | `''` | 字体图标颜色，图片不着色 |
| prefix | `string` | `'m-icon'` | 字体图标类名前缀 |
| spin | `boolean` | `false` | 持续旋转 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(payload: { name: string }) => void` | 点击后返回当前名称 |

### Slots

无。

### Expose

无公开实例方法。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，宿主布局与动画需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '用于文档交互预览，原生能力按下方说明模拟' }
]" />

浏览器图集直接读取仓库 `icons.config.json`，与字体构建清单保持一致。复制由浏览器 Clipboard API 完成，失败会显示提示；小程序复制行为使用示例中的原生 API。需要新增图标时更新图标配置并运行 `pnpm build:icons`。
