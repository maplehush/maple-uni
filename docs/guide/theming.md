---
title: 主题定制
description: 从全局 Token 到组件变量，让品牌自然融入
---
# 主题定制

maple-uni 的样式以 `--m-*` CSS Variables 为基础。全局品牌变量、语义变量与组件内部变量各司其职，让主题配置与组件使用保持简单。

## 全局配置容器

在需要换肤的区域外层使用 `m-config-provider`。`theme` 支持 `light` 和 `dark`，`themeVars` 用于覆写主题变量。

```vue
<template>
  <m-config-provider :theme="dark ? 'dark' : 'light'" :theme-vars="themeVars">
    <view class="theme-demo">
      <m-switch v-model="dark" />
      <m-button color="primary">品牌按钮</m-button>
    </view>
  </m-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const dark = ref(false);
const themeVars = {
  '--m-primary-color': '#fa541c',
  '--m-primary-rgb': '250 84 28',
};
</script>

<style lang="scss" scoped>
.theme-demo {
  display: flex;
  align-items: center;
  gap: 24rpx;
  padding: 32rpx;
  background-color: var(--m-bg-color-page);
}
</style>
```

`primaryColor` 这类驼峰键也会转换为 `--m-primary-color`。使用完整 CSS 变量名能更直观地对应源码。

## 核心 Token

| 变量 | 浅色默认值 | 用途 |
| --- | --- | --- |
| `--m-primary-color` | `#1677ff` | 主要操作与选中态 |
| `--m-primary-rgb` | `22 119 255` | 主色透明表面，使用空格分隔 |
| `--m-primary-color-light` | 主色的 10% 透明度 | 浅底主色区域 |
| `--m-bg-color-page` | `#f5f6f8` | 页面背景 |
| `--m-bg-color-container` | `#fff` | 组件表面 |
| `--m-text-color-primary` | `#18181b` | 主要文字 |
| `--m-border-level-1-color` | `#e4e4e7` | 轻量边框 |
| `--m-radius-default` | `16rpx` | 默认圆角 |

完整定义以 `packages/maple-uni/styles/tokens.scss` 为准。切换品牌主色时，应同步调整 RGB；需要精确控制悬停与按下颜色时，也应覆写对应的 hover / active Token。

## 局部样式定制

公开定制入口为 `customClass` 与 `customStyle`，在模板中可写作 `custom-class`、`:custom-style`：

```vue
<m-button color="primary" :custom-style="{ borderRadius: '20rpx' }">
  局部圆角
</m-button>
```

定制作用节点和组件内部读取的变量，以各组件源码或正式 API 文档为准；不要依赖未公开的内部选择器。

## 弹层主题

配置容器会同步弹层主题状态。对于通过 `root-portal` 提升层级的弹层，组件会使用同步后的主题类和变量。多配置容器同时存在时，应明确应用的全局主题来源。

## 浏览器文档站的换算

文档站复用真实 Token，并在样式构建时把 `2rpx` 转为 `1px`。这仅用于网页预览；小程序源码与使用示例继续使用 rpx。
