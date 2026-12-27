---
title: ShareSheet 分享面板
description: "`m-share-sheet` 展示一行或多行分享入口，选择后关闭并返回选项。"
component: share-sheet
---

# ShareSheet 分享面板

`m-share-sheet` 展示一行或多行分享入口，选择后关闭并返回选项。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 单行分享

openType=share 用于微信原生好友分享入口，浏览器只反馈点击。

<DemoCard scene-id="share-sheet-basic" title="单行分享">

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { MShareSheetOption } from 'maple-uni';
const show = ref(false);
const result = ref('');
const options: MShareSheetOption[] = [{ name: '微信好友', icon: 'message-circle', openType: 'share' }, { name: '复制链接', icon: 'link' }];
</script>
<template>
  <m-button @click="show = true">打开分享面板</m-button>
  <m-share-sheet v-model:show="show" :options="options" @select="result = $event.option.name" />
  <m-text :text="result" />
</template>
```

</DemoCard>

### 多行选项

二维 options 按行展示，每行可横向滚动。

<DemoCard scene-id="share-sheet-multiline" title="多行选项">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const options = [[{ name: '微信好友', icon: 'message-circle' }, { name: '朋友圈', icon: 'compass' }], [{ name: '保存海报', icon: 'camera' }, { name: '收藏', icon: 'star' }]];
</script>
<template>
  <m-button @click="show = true">打开多行分享</m-button>
  <m-share-sheet v-model:show="show" :options="options" />
</template>
```

</DemoCard>

### 副标题说明

description 提供面板说明，不自动实现复制、海报保存等业务能力。

<DemoCard scene-id="share-sheet-desc" title="副标题说明">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const options = [{ name: '复制链接', icon: 'link' }];
</script>
<template>
  <m-button @click="show = true">打开说明分享</m-button>
  <m-share-sheet v-model:show="show" title="分享给好友" description="选择一种方式分享" :options="options" />
</template>
```

</DemoCard>

## API

### m-share-sheet Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| title | `string` | `'立即分享给好友'` | 提示标题或弹层标题 |
| description | `string` | `''` | 副标题或顶部说明 |
| options | `MShareSheetOption[] \| MShareSheetOption[][]` | `[]` | 分享选项，一维或二维数组 |
| cancelText | `string` | `'取消'` | 取消按钮文案 |

### m-share-sheet Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| select | `(payload: { option: MShareSheetOption; index: number }) => void` | 点击可用操作项 |
| cancel | `() => void` | 取消或点击遮罩关闭 |

### m-share-sheet Slots

无。

### m-share-sheet Methods

无公开实例方法。

### MShareSheetOption

包含必填 name:string、icon:string，可选 color:string、openType:share 或空字符串。options 为一维或二维数组，select 返回当前 option 和索引。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'openType=share 可配置原生好友分享；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '按平台接入分享能力；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '仅模拟选项点击，不发送分享' }
]" />

微信好友分享需配置对应小程序转发流程，选项 openType=share 透传到原生按钮；其他选项只发出 select。支付宝能力需按平台核对。浏览器没有原生分享、剪贴板或保存动作，仅回显选项。
