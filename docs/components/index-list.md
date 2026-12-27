---
title: IndexList 索引列表
description: "`m-index-list` 通过 groups 渲染分组与右侧索引条，不使用 m-index-anchor 子组件。"
component: index-list
---

# IndexList 索引列表

`m-index-list` 通过 groups 渲染分组与右侧索引条，不使用 m-index-anchor 子组件。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 字母索引

每组包含 index 和 items，点击索引定位到对应组。

<DemoCard scene-id="index-list-basic" title="字母索引">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const groups = ['A', 'B', 'C'].map(index => ({ index, items: Array.from({ length: 6 }, (_, i) => ({ label: `${index} 联系人 ${i + 1}`, value: `${index}-${i}` })) }));
const selected = ref('');
</script>
<template>
  <m-index-list :groups="groups" height="520rpx" @select="selected = $event.item.label" />
  <m-text :text="selected" />
</template>
```

</DemoCard>

### 自定义分组

index 可以是中文或其他短字符串，title 可自定义分组标题。

<DemoCard scene-id="index-list-custom" title="自定义分组">

```vue
<template>
  <m-index-list height="520rpx" :groups="[
    { index: '热门', title: '热门分组', items: [{ label: '推荐城市', value: 1 }] },
    { index: '城市', title: '城市分组', items: [{ label: '北京', value: 2, desc: '首都' }] }
  ]" />
</template>
```

</DemoCard>

## API

### m-index-list Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| groups | `MIndexListGroup[]` | `[]` | 索引分组数据 |
| height | `string \| number` | `'680rpx'` | 容器高度，数字单位 rpx |
| sticky | `boolean` | `true` | 分组标题吸顶 |
| vibrate | `boolean` | `true` | 索引切换时尝试短振动 |

### m-index-list Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| select | `(payload: { index: string; item: MIndexListGroup['items'][number] }) => void` | 点击列表项目 |

### m-index-list Slots

无。

### m-index-list Expose

无公开实例方法。

### MIndexListGroup（分组数据）

当前仓库没有 m-index-anchor 组件，分组标题由数据自动生成，不存在子组件 Props / Events / Slots。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| index | `string` | 索引值，必填，建议唯一短字符串 |
| title | `string` | 可选分组标题；默认使用 index |
| items | `Array<{ label: string; value?: string \| number; desc?: string }>` | 列表项目；label 必填 |

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器采用本地滚动与字母按钮模拟定位，不调用原生振动；原生的触摸滑动索引与振动需真机验收。原生当前只在索引操作时更新激活字母，浏览器适配还会按内容滚动更新高亮。
