---
title: Switch 开关
description: 受控切换、三档尺寸、异步加载与禁用
component: switch
---

# Switch 开关

`m-switch`

用于布尔状态的切换。`v-model` 对应 `modelValue` 与 `update:modelValue`；未绑定时不会自动保存独立状态。

## 基础用法

通过 `v-model` 同步当前状态，切换后以布尔值触发 `change`。

## 代码演示

### 基础切换

<DemoCard scene-id="switch-basic" title="基础切换">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const enabled = ref(false);
</script>

<template>
  <m-switch v-model="enabled" />
  <text>{{ enabled ? '已开启' : '已关闭' }}</text>
</template>
```

</DemoCard>

### 开关尺寸

<DemoCard scene-id="switch-size" title="开关尺寸">

```vue
<script setup lang="ts">
import { reactive } from 'vue';
const enabled = reactive({ small: true, medium: true, large: true });
</script>

<template>
  <m-switch v-model="enabled.small" size="small" />
  <m-switch v-model="enabled.medium" size="medium" />
  <m-switch v-model="enabled.large" size="large" />
</template>
```

</DemoCard>

### 加载与异步切换

<DemoCard scene-id="switch-loading" title="加载与异步切换" :collapsible="true" :default-expanded="false">

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
const enabled = ref(false);
const pending = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

function onAsyncChange(value: boolean) {
  if (pending.value) return;
  pending.value = true;
  timer = setTimeout(() => {
    enabled.value = value;
    pending.value = false;
  }, 1500);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <m-switch :model-value="enabled" :loading="pending" @update:model-value="onAsyncChange" />
  <text>{{ pending ? '正在切换…' : enabled ? '已开启' : '已关闭' }}</text>
</template>
```

</DemoCard>

### 禁用状态

<DemoCard scene-id="switch-disabled" title="禁用状态">

```vue
<template>
  <m-switch :model-value="false" :disabled="true" />
  <m-switch :model-value="true" :disabled="true" />
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `boolean` | `false` | 受控开关状态，与 `update:modelValue` 配合 |
| disabled | `boolean` | `false` | 禁止切换，不派发更新或 change |
| loading | `boolean` | `false` | 显示加载图标，并拦截重复点击 |
| size | `'small' \| 'medium' \| 'large'` | `'medium'` | 开关尺寸 |
| activeColor | `string` | `''` | 开启状态背景色；未设置时读取主色 |
| customClass | `string` | `''` | 自定义根节点类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### Events

| 事件名 | 说明 | 参数签名 |
| --- | --- | --- |
| update:modelValue | 非禁用且非加载时请求更新状态 | `(value: boolean) => void` |
| change | 同次切换请求中，update:modelValue 之后触发 | `(value: boolean) => void` |

异步受控模式中，组件先派发请求值，父组件决定何时提交 `modelValue`。组件不会等待 `change` 回调中的 Promise。

### Slots

无公开插槽。组件没有 `defineExpose` 方法。

### 样式定制

通过 `customClass` / `customStyle` 定制根节点。组件读取 `--m-primary-color`、`--m-bg-color-component`、`--m-switch-w`、`--m-switch-h`、`--m-switch-thumb` 等变量；尺寸模式会设定对应开关几何变量。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本阶段未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，原生行为与宿主布局需真机复验' },
  { platform: '浏览器演示', status: 'limited', note: '文档交互演示层，不替代小程序原生能力' }
]" />

浏览器演示补充了可访问角色和空格键操作，这些展示层行为不属于小程序组件的公开 API。
