---
title: ActionSheet 动作菜单
description: "`m-action-sheet` 展示基础、描述与危险操作项；没有独立 title 参数。"
component: action-sheet
---

# ActionSheet 动作菜单

`m-action-sheet` 展示基础、描述与危险操作项；没有独立 title 参数。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础选项

actions 使用 label 字段，选择后返回 item/index。

<DemoCard scene-id="action-sheet-basic" title="基础选项">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const actions = [{ label: '保存' }, { label: '另存为' }];
const result = ref('');
</script>
<template>
  <m-button @click="show = true">打开操作菜单</m-button>
  <m-action-sheet v-model:show="show" :actions="actions" @select="result = $event.item.label" />
  <m-text :text="result" />
</template>
```

</DemoCard>

### 描述与副文案

顶部 description 与条目 subname 分开配置。

<DemoCard scene-id="action-sheet-desc" title="描述与副文案">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const actions = [{ label: '保存', subname: '保留当前修改' }, { label: '另存为', subname: '保存一份副本' }];
</script>
<template>
  <m-button @click="show = true">打开描述菜单</m-button>
  <m-action-sheet v-model:show="show" description="请选择处理方式" :actions="actions" />
</template>
```

</DemoCard>

### 危险操作

danger 标记红色项，disabled 拦截选择。

<DemoCard scene-id="action-sheet-danger" title="危险操作">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const actions = [{ label: '删除内容', danger: true }, { label: '暂不可用', disabled: true }];
</script>
<template>
  <m-button @click="show = true">打开危险菜单</m-button>
  <m-action-sheet v-model:show="show" :actions="actions" />
</template>
```

</DemoCard>

## API

### m-action-sheet Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 受控显隐，配合 v-model:show |
| description | `string` | `''` | 副标题或顶部说明 |
| actions | `MActionSheetItem[]` | `[]` | 操作项列表 |
| cancelText | `string` | `'取消'` | 取消按钮文案 |
| closeOnOverlayClick | `boolean` | `true` | 点击遮罩关闭 |

### m-action-sheet Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 显隐值更新 |
| select | `(payload: { item: MActionSheetItem; index: number }) => void` | 点击可用操作项 |
| cancel | `() => void` | 取消或点击遮罩关闭 |

### m-action-sheet Slots

无。

### m-action-sheet Methods

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: 'root-portal 固定高层承载弹层；未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '固定层高 z-index 兜底，原生遮挡需确认；需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '屏内隔离定位，不覆盖外部正文' }
]" />

ActionSheet 通过 Popup 展示。微信端由源码 root-portal 承载固定高层，支付宝端需核对固定层高 z-index 兜底的原生遮挡表现；本次未做真机验收。浏览器不创建 portal 到页面根节点，所有遮罩与提示严格限制在手机屏幕内。 浏览器不会执行删除或保存，只回显选择结果。MActionSheetItem 包含 label:string、subname?:string、danger?:boolean、disabled?:boolean。
