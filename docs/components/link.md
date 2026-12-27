---
title: Link 链接
description: "`m-link` 用于文本操作与小程序页面跳转，支持语义色、下划线和图标。"
component: link
---

# Link 链接

`m-link` 用于文本操作与小程序页面跳转，支持语义色、下划线和图标。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 语义颜色

使用 `theme` 设置语义色。

<DemoCard scene-id="link-color" title="语义颜色">

```vue
<template>
  <m-link content="主色链接" theme="primary" />
  <m-link content="普通链接" theme="default" />
  <m-link content="成功链接" theme="success" />
  <m-link content="警告链接" theme="warning" />
  <m-link content="危险链接" theme="danger" />
</template>
```

</DemoCard>

### 下划线

通过 `underline` 单独开启下划线。

<DemoCard scene-id="link-underline" title="下划线">

```vue
<template>
  <m-link content="普通链接" url="/pages/detail/index" />
  <m-link content="下划线链接" underline url="/pages/detail/index" />
</template>
```

</DemoCard>

### 前置图标

`prefixIcon` 设置前置图标；需要后置图标时使用 `suffixIcon`。

<DemoCard scene-id="link-icon" title="前置图标">

```vue
<template>
  <m-link content="查看详情" prefix-icon="external-link" url="/pages/detail/index" />
</template>
```

</DemoCard>

### 禁用状态

禁用后不发出点击事件，也不执行路由。

<DemoCard scene-id="link-disabled" title="禁用状态">

```vue
<template>
  <m-link content="禁用链接" disabled url="/pages/detail/index" />
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| content | `string` | `''` | 无默认插槽内容时显示的文案 |
| theme | `'primary' \| 'default' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | 语义色 |
| underline | `boolean` | `false` | 显示下划线 |
| disabled | `boolean` | `false` | 拦截点击和跳转 |
| prefixIcon | `string` | `''` | 前置图标名 |
| suffixIcon | `string` | `''` | 后置图标名 |
| url | `string` | `''` | 非空时调用 uni.navigateTo |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 非禁用时触发，先发出事件再执行路由 |

### Slots

| 插槽 | 说明 |
| --- | --- |
| default | 链接文案，覆盖 content |

### Expose

无公开实例方法。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，宿主布局与动画需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '用于文档交互预览，原生能力按下方说明模拟' }
]" />

小程序的 `url` 使用 `uni.navigateTo`，需填入已注册的非 tabBar 页面路径。浏览器演示留空原生 `url`，通过点击回显拟跳转路径；不会打开站外页面。示例路径需替换为项目中的真实页面。
