---
title: PrivacyPopup 隐私协议
description: "`m-privacy-popup` 展示协议与同意/拒绝按钮。浏览器演示不产生真实授权。"
component: privacy-popup
---

# PrivacyPopup 隐私协议

`m-privacy-popup` 展示协议与同意/拒绝按钮。浏览器演示不产生真实授权。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 隐私协议弹窗

协议触发时机与业务授权流程由小程序应用接入。

<DemoCard scene-id="privacy-popup-basic" title="隐私协议弹窗">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const result = ref('');
</script>
<template>
  <m-button @click="show = true">打开隐私弹窗</m-button>
  <m-privacy-popup v-model:show="show" @agree="result = '同意事件'" @disagree="result = '拒绝事件'" />
  <m-text :text="result" />
</template>
```

</DemoCard>

### 自定义协议文案

自定义标题、链接名、前后文案与按钮，不改变授权机制。

<DemoCard scene-id="privacy-popup-custom" title="自定义协议文案">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
</script>
<template>
  <m-button @click="show = true">查看自定义协议</m-button>
  <m-privacy-popup v-model:show="show" title="请阅读服务协议" contract-name="《Maple 服务协议》" prefix-text="在继续使用前，请阅读" suffix-text="。确认后继续。" agree-text="同意" disagree-text="拒绝" />
</template>
```

</DemoCard>

## API

### m-privacy-popup Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| title | `string` | `'隐私保护指引'` | 提示标题或弹层标题 |
| contractName | `string` | `'《用户隐私保护指引》'` | 协议链接文案 |
| prefixText | `string` | `'在使用当前服务前，请仔细阅读'` | 协议前置文案 |
| suffixText | `string` | `'。如你同意，请点击“同意并继续”。'` | 协议后置文案 |
| agreeText | `string` | `'同意并继续'` | 同意按钮文案 |
| disagreeText | `string` | `'暂不同意'` | 拒绝按钮文案 |

### m-privacy-popup Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| agree | `() => void` | 同意操作 |
| disagree | `() => void` | 拒绝操作 |
| open-contract | `() => void` | 点击协议链接 |

### m-privacy-popup Slots

无。

### m-privacy-popup Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'agreePrivacyAuthorization 原生按钮，授权触发由业务接入；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '同意/拒绝事件与业务协议流程；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '仅模拟同意/拒绝，不产生真实授权' }
]" />

微信模板使用 button open-type=agreePrivacyAuthorization，协议链接可调用 wx.openPrivacyContract。组件本身没有注册 wx.onNeedPrivacyAuthorization；业务需自行接入授权触发流程与平台要求的监听。支付宝的同意操作为事件回调，需按平台实现协议流程。浏览器仅记录模拟同意/拒绝，不调用平台接口，不代表真实授权。
