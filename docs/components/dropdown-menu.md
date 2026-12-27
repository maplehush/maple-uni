---
title: DropdownMenu 下拉菜单
description: "`m-dropdown-menu` 配合 `m-dropdown-item` 提供选项选择与自定义筛选。"
component: dropdown-menu
---

# DropdownMenu 下拉菜单

`m-dropdown-menu` 配合 `m-dropdown-item` 提供选项选择与自定义筛选。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 基础选择

未设置 title 时，触发器会显示当前选项文案。

<DemoCard scene-id="dropdown-basic" title="基础选择">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('default');
const options = [{ label: '默认排序', value: 'default' }, { label: '价格升序', value: 'price' }, { label: '销量优先', value: 'sales' }];
</script>
<template>
  <m-dropdown-menu><m-dropdown-item v-model="value" :options="options" /></m-dropdown-menu>
</template>
```

</DemoCard>

### 自定义筛选

默认插槽替换选项列表，通过子组件 close 方法收起。

<DemoCard scene-id="dropdown-custom" title="自定义筛选">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const filter = ref<{ close: () => void }>();
const price = ref(500);
const applied = ref(500);
function apply() { applied.value = price.value; filter.value?.close(); }
</script>
<template>
  <m-dropdown-menu>
    <m-dropdown-item ref="filter" title="自定义筛选">
      <m-slider v-model="price" :max="1000" :step="100" />
      <m-button @click="apply">应用筛选</m-button>
    </m-dropdown-item>
  </m-dropdown-menu>
  <m-text :text="`已应用上限：${applied}`" />
</template>
```

</DemoCard>

### 禁用项

菜单项与选项均支持 disabled。

<DemoCard scene-id="dropdown-disabled" title="禁用项">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const value = ref('enabled');
const options = [{ label: '暂不可选', value: 'disabled', disabled: true }, { label: '可用选项', value: 'enabled' }];
</script>
<template>
  <m-dropdown-menu>
    <m-dropdown-item title="禁用菜单" disabled />
    <m-dropdown-item v-model="value" :options="options" />
  </m-dropdown-menu>
</template>
```

</DemoCard>

## API

### m-dropdown-menu Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| direction | `'down' \| 'up'` | `'down'` | 方向：down / up |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-dropdown-menu Events

无。

### m-dropdown-menu Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-dropdown-item 子项 |

### m-dropdown-menu Expose

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| closeAll | `() => void` | 关闭当前展开项 |

### m-dropdown-item Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number` | `''` | 当前选中值，配合 v-model |
| title | `string` | `''` | 标题文案 |
| options | `MDropdownOption[]` | `[]` | 选项数组 |
| disabled | `boolean` | `false` | 禁用交互 |

### m-dropdown-item Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: string \| number) => void` | 选中值更新 |
| change | `(value: string \| number) => void` | 点击可用选项后触发，包含重复选择 |

### m-dropdown-item Slots

| 插槽 | 说明 |
| --- | --- |
| default | 自定义筛选面板，覆盖 options 列表 |

### m-dropdown-item Expose

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| close | `() => void` | 关闭所属菜单 |

### MDropdownOption

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| label | `string` | 文案 |
| value | `string \| number` | 选中值 |
| disabled | `boolean` | 可选，禁用选项 |

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器面板与遮罩使用 absolute，锚定菜单条下方，仅覆盖当前演示卡内的区域；不使用原生节点测量。原生组件通过 selector query 测量菜单条并定位弹层。DropdownItem 没有 customClass/customStyle 参数。
