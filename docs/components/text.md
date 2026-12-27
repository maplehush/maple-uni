---
title: Text 文本
description: "`m-text` 提供语义色、手机号脱敏、金额格式化、省略与复制。"
component: text
---

# Text 文本

`m-text` 提供语义色、手机号脱敏、金额格式化、省略与复制。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接在模板中使用组件。数值尺寸默认是 rpx；需要浏览器与小程序一致时可显式传入 px。

## 代码演示

### 语义颜色

使用 `type` 控制语义色，`color` 可覆盖具体颜色。

<DemoCard scene-id="text-color" title="语义颜色">

```vue
<template>
  <m-text text="普通文本" />
  <m-text text="次要文本" type="secondary" />
  <m-text text="主色文本" type="primary" />
  <m-text text="成功文本" type="success" />
  <m-text text="警告文本" type="warning" />
  <m-text text="危险文本" type="danger" />
</template>
```

</DemoCard>

### 格式化

`phone` 配合 `encrypt` 隐藏中间四位；`price` 添加人民币符号并保留两位小数。金额模式不支持脱敏。

<DemoCard scene-id="text-format" title="格式化">

```vue
<template>
  <m-text text="13800138000" mode="phone" encrypt />
  <m-text :text="1234.5" mode="price" />
</template>
```

</DemoCard>

### 文本省略

`lines=1` 为单行，`lines>1` 为多行，容器需要有确定宽度。

<DemoCard scene-id="text-ellipsis" title="文本省略">

```vue
<template>
  <view style="width: 300rpx">
    <m-text text="这是一段较长的单行文本内容，用于观察省略效果" :lines="1" />
    <m-text text="这是一段较长的多行文本内容，超过两行后省略。可以结合固定宽度容器使用。" :lines="2" />
  </view>
</template>
```

</DemoCard>

### 点击复制

小程序端通过 `uni.setClipboardData` 复制原始 `text`；成功后触发 `copy`。

<DemoCard scene-id="text-copy" title="点击复制">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const copied = ref('');
</script>
<template>
  <m-text text="maple-uni 组件库" copyable @copy="copied = $event" />
  <m-text :text="`已复制内容：${copied}`" />
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | `string \| number` | `''` | 原始文本 |
| type | `'default' \| 'secondary' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 语义色 |
| mode | `'text' \| 'price' \| 'phone'` | `'text'` | 格式化模式 |
| size | `string \| number` | `''` | 字号，数字默认 rpx |
| color | `string` | `''` | 文字颜色 |
| bold | `boolean` | `false` | 加粗 |
| lines | `number` | `0` | 0 不限制，1 单行，大于 1 多行省略 |
| encrypt | `boolean` | `false` | 仅 phone 模式且长度至少 7 时脱敏 |
| copyable | `boolean` | `false` | 点击复制原文 |
| selectable | `boolean` | `false` | 原生文本可选中 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| click | `(event: unknown) => void` | 点击时触发 |
| copy | `(value: string) => void` | 剪贴板写入成功后触发，值为原文 |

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

无默认插槽，使用 `text` 传入内容。浏览器复制由演示适配层调用 Clipboard API，显示屏内提示；权限失败会提示手动复制。复制对象为原文，和脱敏、格式化后的显示值不同。
