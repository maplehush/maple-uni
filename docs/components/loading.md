---
title: Loading 加载
description: "`m-loading` 使用旋转图标展示等待状态，可组合文字、方向与颜色。"
component: loading
---

# Loading 加载

`m-loading` 使用旋转图标展示等待状态，可组合文字、方向与颜色。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 加载风格

当前真实组件仅有环形风格，没有 `theme` 参数。手机内的极光效果为额外的纯 CSS 浏览器展示，不代表组件支持极光 API。

<DemoCard scene-id="loading-theme" title="加载风格">

```vue
<template>
  <m-loading />
</template>
```

</DemoCard>

### 尺寸规格

`size` 传给内部图标。

<DemoCard scene-id="loading-size" title="尺寸规格">

```vue
<template>
  <m-loading :size="32" />
  <m-loading :size="48" />
  <m-loading :size="64" />
</template>
```

</DemoCard>

### 文案方向

`vertical` 切换纵向排列。

<DemoCard scene-id="loading-layout" title="文案方向">

```vue
<template>
  <m-loading text="水平加载" />
  <m-loading text="垂直加载" vertical />
</template>
```

</DemoCard>

### 自定义颜色

默认使用 `--m-primary-color`，`color` 只控制指示器。

<DemoCard scene-id="loading-color" title="自定义颜色">

```vue
<template>
  <m-loading color="#722ed1" text="加载中" />
  <m-loading color="var(--m-primary-color)" text="跟随主题" />
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | `string` | `''` | 提示文案，优先于默认插槽 |
| size | `string \| number` | `'40rpx'` | 图标尺寸，数字默认 rpx |
| color | `string` | `''` | 图标颜色，留空使用主色 Token |
| vertical | `boolean` | `false` | 垂直排列 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

无。

### Slots

| 插槽 | 说明 |
| --- | --- |
| default | text 为空时显示的提示内容 |

### Expose

无公开实例方法。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，宿主布局与动画需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '用于文档交互预览，原生能力按下方说明模拟' }
]" />

原生组件与浏览器补充效果均使用 CSS 动画。极光示例通过主色 Token 绘制，不依赖图片或网络资源。文案颜色继承次要文字 Token，不随 `color` 改变。
