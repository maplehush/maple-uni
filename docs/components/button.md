---
title: Button 按钮
description: 按钮的六个独立使用维度与真实 API
component: button
---

# Button 按钮

`m-button`

用于触发即时操作，支持 `color` × `variant` 正交组合、三档尺寸、多种形状、禁用态与加载态。

## 基础用法

配置 `easycom` 后无需手动引入，直接在模板中使用 `<m-button>`。

## 代码演示

### 语义颜色

通过 `color` 设置按钮语义，支持 `primary`、`default`、`danger`、`success`、`warning`。

<DemoCard scene-id="button-color" title="语义颜色">

```vue
<template>
  <m-button color="primary">主按钮</m-button>
  <m-button color="default">默认按钮</m-button>
  <m-button color="danger">危险按钮</m-button>
  <m-button color="success">成功按钮</m-button>
  <m-button color="warning">警告按钮</m-button>
</template>
```

</DemoCard>

### 按钮形态

通过 `variant` 设置视觉形态，支持 `solid`、`outlined`、`dashed`、`light`、`text`。

<DemoCard scene-id="button-variant" title="按钮形态">

```vue
<template>
  <m-button color="primary" variant="solid">实心按钮</m-button>
  <m-button color="primary" variant="outlined">描边按钮</m-button>
  <m-button color="primary" variant="dashed">虚线按钮</m-button>
  <m-button color="primary" variant="light">浅底按钮</m-button>
  <m-button color="primary" variant="text">文字按钮</m-button>
</template>
```

</DemoCard>

### 按钮尺寸

通过 `size` 设置尺寸，支持 `small`、`medium`、`large`。

<DemoCard scene-id="button-size" title="按钮尺寸">

```vue
<template>
  <m-button color="primary" size="small">小号</m-button>
  <m-button color="primary" size="medium">中号</m-button>
  <m-button color="primary" size="large">大号</m-button>
</template>
```

</DemoCard>

### 按钮形状

通过 `shape` 设置形状，支持 `rectangle`、`round`、`circle`，配合 `block` 可展示通栏按钮。

<DemoCard scene-id="button-shape" title="按钮形状">

```vue
<template>
  <m-button color="primary" shape="rectangle">矩形</m-button>
  <m-button color="primary" shape="round">胶囊</m-button>
  <m-button color="primary" shape="circle" icon="plus" />
  <m-button color="primary" shape="round" :block="true">通栏按钮</m-button>
</template>
```

</DemoCard>

### 禁用状态

通过 `disabled` 禁用按钮交互。

<DemoCard scene-id="button-disabled" title="禁用状态">

```vue
<template>
  <m-button color="primary" :disabled="true">禁用主按钮</m-button>
  <m-button color="primary" variant="outlined" :disabled="true">描边禁用</m-button>
  <m-button color="primary" variant="text" :disabled="true">文字禁用</m-button>
</template>
```

</DemoCard>

### 加载状态

通过 `loading` 展示加载指示器并阻止重复点击。

<DemoCard scene-id="button-loading" title="加载状态" :collapsible="true" :default-expanded="false">

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
let timer: ReturnType<typeof setTimeout> | undefined;
onBeforeUnmount(() => clearTimeout(timer));

const loading = ref(false);

function onSubmit() {
  if (loading.value) return;
  loading.value = true;
  timer = setTimeout(() => {
    loading.value = false;
  }, 1500);
}
</script>

<template>
  <m-button color="primary" :loading="loading" @click="onSubmit">
    {{ loading ? '提交中...' : '点击加载' }}
  </m-button>
</template>
```

</DemoCard>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| color | `string` | `'default'` | 语义颜色：`default` / `primary` / `danger` / `success` / `warning` |
| variant | `string` | `'solid'` | 视觉形态：`solid` / `outlined` / `dashed` / `light` / `text` |
| size | `string` | `'medium'` | 尺寸：`small` / `medium` / `large` |
| shape | `string` | `'round'` | 形状：`rectangle` / `round` / `circle` |
| block | `boolean` | `false` | 是否为通栏块级按钮 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 是否处于加载态（加载期间拦截点击） |
| icon | `string` | `''` | 前置 Lucide 图标名称 |
| openType | `string` | `''` | 平台原生按钮开放能力；禁用和加载时不透传，浏览器不执行原生能力 |
| customClass | `string` | `''` | 自定义根节点类名 |
| customStyle | `string \| CSSProperties` | `''` | 自定义根节点内联样式 |

### Events

| 事件名 | 说明 | 参数签名 |
| --- | --- | --- |
| click | 点击按钮且非禁用、非加载态时触发 | `(event: unknown) => void` |

### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 按钮文案内容 |

## 平台差异与注意事项

<PlatformTable
  :rows="[
    { platform: '微信小程序', status: 'unverified', note: '正式目标平台；原生开放能力需在开发者工具与真机验证' },
    { platform: '支付宝小程序', status: 'unverified', note: '源码含宿主样式兜底；本阶段未做真机验收' },
    { platform: '浏览器演示', status: 'limited', note: '仅用于文档交互预览，不含小程序原生开放能力' }
  ]"
/>

### 样式定制

通过 `customClass` / `customStyle` 定制按钮根节点。组件读取 `--m-primary-color`、`--m-primary-rgb`、语义色、文字与边框 Token；通用换肤见[主题定制](/guide/theming)。
