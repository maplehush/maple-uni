---
title: Dialog 确认框
description: 常规确认、危险操作与单按钮提示
component: dialog
---

# Dialog 确认框

`m-dialog`

以清晰的标题、内容和分割线按钮确认当前操作。弹窗由 `v-model:show` 控制，确认与取消事件均不携带参数。

## 基础用法

设置 `title` 和 `content`，在 `confirm`、`cancel` 中处理业务结果。浏览器演示采用屏内适配层；小程序组件使用 Popup / root-portal。

## 代码演示

### 常规确认框

<DemoCard scene-id="dialog-basic" title="常规确认框" :collapsible="true" :default-expanded="false">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const result = ref('最近操作：尚未操作');
function onConfirm() { result.value = '最近操作：确认（确认操作）'; }
function onCancel() { result.value = '最近操作：取消（确认操作）'; }
</script>

<template>
  <m-button color="primary" @click="show = true">打开确认框</m-button>
  <m-dialog
    v-model:show="show"
    title="确认操作"
    content="是否保存本次修改？"
    :close-on-overlay-click="true"
    @confirm="onConfirm"
    @cancel="onCancel"
  />
  <text>{{ result }}</text>
</template>
```

</DemoCard>

### 危险操作

<DemoCard scene-id="dialog-danger" title="危险操作" :collapsible="true" :default-expanded="false">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const result = ref('最近操作：尚未操作');
function onConfirm() { result.value = '最近操作：确认（删除内容？）'; }
function onCancel() { result.value = '最近操作：取消（删除内容？）'; }
</script>

<template>
  <m-button color="danger" @click="show = true">删除内容</m-button>
  <m-dialog
    v-model:show="show"
    title="删除内容？"
    content="删除后将无法恢复，请确认是否继续。"
    confirm-theme="danger" confirm-text="删除"
    @confirm="onConfirm"
    @cancel="onCancel"
  />
  <text>{{ result }}</text>
</template>
```

</DemoCard>

### 单按钮提示框

<DemoCard scene-id="dialog-alert" title="单按钮提示框" :collapsible="true" :default-expanded="false">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const result = ref('最近操作：尚未操作');
function onConfirm() { result.value = '最近操作：确认（温馨提示）'; }
function onCancel() { result.value = '最近操作：取消（温馨提示）'; }
</script>

<template>
  <m-button color="primary" variant="outlined" @click="show = true">查看提示</m-button>
  <m-dialog
    v-model:show="show"
    title="温馨提示"
    content="你的设置已保存，可继续浏览。"
    :show-cancel="false" confirm-text="知道了"
    @confirm="onConfirm"
    @cancel="onCancel"
  />
  <text>{{ result }}</text>
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 显示状态，支持 `v-model:show` |
| title | `string` | `''` | 弹窗标题 |
| content | `string` | `''` | 正文；默认插槽存在时由插槽覆盖 |
| showCancel | `boolean` | `true` | 是否显示取消按钮和两按钮之间的分隔线 |
| cancelText | `string` | `'取消'` | 取消按钮文案 |
| confirmText | `string` | `'确认'` | 确认按钮文案 |
| confirmTheme | `'primary' \| 'danger'` | `'primary'` | 确认按钮语义色；危险操作使用 danger |
| closeOnOverlayClick | `boolean` | `false` | 点击遮罩关闭并派发 cancel |
| overlayBlur | `boolean` | `false` | 是否启用遮罩模糊 |

### Events

| 事件名 | 说明 | 参数签名 |
| --- | --- | --- |
| update:show | 点击确认、取消或允许关闭的遮罩时更新为 false | `(visible: boolean) => void` |
| confirm | 点击确认按钮，更新显示状态之后触发 | `() => void` |
| cancel | 点击取消按钮或通过遮罩关闭时触发 | `() => void` |

### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 自定义正文内容，覆盖 content |

### 样式与方法

组件没有公开的命令式方法。通过主题 Token 调整主色、危险色、容器背景、文字与分隔线；当前 Dialog Props 未提供独立的 `customClass` / `customStyle`，不要将 Popup 的参数直接当成 Dialog 的参数。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本阶段未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，原生行为与宿主布局需真机复验' },
  { platform: '浏览器演示', status: 'limited', note: '文档交互演示层，不替代小程序原生能力' }
]" />

手机里的遮罩、确认框与结果记录由浏览器适配层呈现，全部限制在手机屏内。键盘 Escape 与焦点管理是网页演示补充行为；不会触发真实删除、授权或上传。
