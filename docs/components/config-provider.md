---
title: ConfigProvider 全局配置
description: "`m-config-provider` 为子树设置深浅主题与 CSS Token，并同步原生弹层的主题上下文。"
component: config-provider
---

# ConfigProvider 全局配置

`m-config-provider` 为子树设置深浅主题与 CSS Token，并同步原生弹层的主题上下文。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 深浅色切换

`theme` 仅接受 `light` 与 `dark`。

<DemoCard scene-id="cp-theme" title="深浅色切换">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const dark = ref(false);
</script>
<template>
  <m-button @click="dark = !dark">切换局部主题</m-button>
  <m-config-provider :theme="dark ? 'dark' : 'light'">
    <m-text text="局部主题内容" />
    <m-button color="primary">主题按钮</m-button>
  </m-config-provider>
</template>
```

</DemoCard>

### 局部主题色覆写

键名支持完整 CSS 变量名，也支持 `primaryColor` 形式；普通内容的样式仅向子树继承。

<DemoCard scene-id="cp-vars" title="局部主题色覆写">

```vue
<template>
  <m-config-provider :theme-vars="{ primaryColor: '#722ed1', '--m-primary-rgb': '114 46 209' }">
    <m-button color="primary">紫色按钮</m-button>
  </m-config-provider>
  <m-button color="primary">外部主色保持站点设置</m-button>
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| theme | `'light' \| 'dark'` | `'light'` | 主题模式 |
| themeVars | `Record<string, string \| number>` | `{}` | Token 覆写；驼峰键自动转为 --m-* |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

无。

### Slots

| 插槽 | 说明 |
| --- | --- |
| default | 主题作用范围内的内容 |

### Expose

无公开实例方法。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，宿主布局与动画需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '用于文档交互预览，原生能力按下方说明模拟' }
]" />

容器默认 `min-height: 100%`；卡片内使用可通过 `customStyle` 覆写。普通 CSS Token 的作用域是子树；源码还会更新共享的原生弹层主题上下文，多个 Provider 并存时需留意最后一次同步的值。浏览器演示只展示子树样式，不创建原生弹层。
