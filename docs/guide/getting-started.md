---
title: 快速开始
description: 用 Vue 3 和 easycom 开始构建小程序
---
# 快速开始

maple-uni 面向微信与支付宝小程序，采用 Vue 3、TypeScript 与 Sass。通过 easycom 按需识别组件，无需逐个注册。

## 安装

在你的 Uni-app Vue 3 项目中，使用项目采用的 npm registry 安装组件包：

```bash
pnpm add maple-uni
pnpm add -D sass
```

本仓库内的 playground 使用 `maple-uni: workspace:*` 连接本地组件包；包是否可从外部 registry 获取，以实际发布状态为准。

## 配置 easycom

在 `pages.json` 中加入规则，保留你的现有页面配置：

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^m-(.*)": "maple-uni/components/m-$1/m-$1.vue"
    }
  },
  "pages": [
    { "path": "pages/index/index" }
  ]
}
```

`m-button` 会定位到 `components/m-button/m-button.vue`，父子组件也使用相同规则。

## 引入设计 Token

在 `App.vue` 的全局样式中引入主题变量：

```vue
<script setup lang="ts"></script>

<style lang="scss">
@use 'maple-uni/styles/tokens.scss';
</style>
```

## 编写第一个页面

以下示例可作为 `pages/index/index.vue` 使用。按钮点击会更新计数，重置按钮会恢复初始状态。

```vue
<template>
  <m-config-provider theme="light">
    <view class="welcome">
      <text>你好，Maple Uni！已点击 {{ count }} 次</text>
      <m-button color="primary" @click="count += 1">开始体验</m-button>
      <m-button color="primary" variant="outlined" @click="count = 0">重置</m-button>
    </view>
  </m-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const count = ref(0);
</script>

<style lang="scss" scoped>
.welcome {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24rpx;
  padding: 40rpx;
}
</style>
```

## 运行与验证

在本仓库中运行：

```bash
pnpm install
pnpm dev:wx
# 或 pnpm dev:alipay
```

将相应产物导入平台开发者工具。原生下拉、键盘、授权、分享和导航安全区还需真机复验。

继续阅读[主题定制](/guide/theming)，或前往[组件总览](/components/overview)。
