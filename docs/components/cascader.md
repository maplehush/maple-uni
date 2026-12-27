---
title: Cascader 级联选择
description: "`m-cascader` 支持 tab 与 step 路径，叶子选项触发 finish。"
component: cascader
---

# Cascader 级联选择

`m-cascader` 支持 tab 与 step 路径，叶子选项触发 finish。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 标签路径

options 为完整层级树，modelValue 是路径值数组。

<DemoCard scene-id="cascader-tab" title="标签路径">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref<Array<string | number>>([]);
const options = [{ label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz', children: [{ label: '西湖区', value: 'xh' }] }] }];
</script>
<template>
  <m-button @click="show = true">选择地区</m-button>
  <m-cascader v-model="value" v-model:show="show" :options="options" theme="tab" />
</template>
```

</DemoCard>

### 步骤路径

theme=step 显示纵向路径。

<DemoCard scene-id="cascader-step" title="步骤路径">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const show = ref(false);
const value = ref<Array<string | number>>([]);
const options = [{ label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] }];
</script>
<template>
  <m-button @click="show = true">逐级选择</m-button>
  <m-cascader v-model="value" v-model:show="show" :options="options" theme="step" />
</template>
```

</DemoCard>

### 异步加载数据

当前没有 lazy-load/load 回调；业务先准备 options，再打开选择器。

<DemoCard scene-id="cascader-async" title="异步加载数据">

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import type { MCascaderOption } from 'maple-uni';
const show = ref(false);
const loading = ref(false);
const value = ref<Array<string | number>>([]);
const options = ref<MCascaderOption[]>([]);
let timer: ReturnType<typeof setTimeout> | undefined;
function load() {
  if (loading.value) return;
  loading.value = true;
  timer = setTimeout(() => {
    options.value = [{ label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] }];
    loading.value = false;
    show.value = true;
  }, 600);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <m-button :loading="loading" @click="load">异步加载并选择</m-button>
  <m-cascader v-model="value" v-model:show="show" :options="options" />
</template>
```

</DemoCard>

## API

### m-cascader Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | `boolean` | `false` | 弹层显隐，配合 v-model:show |
| modelValue | `Array<string \| number>` | `[]` | 受控值，配合 v-model |
| options | `MCascaderOption[]` | `[]` | 级联选项树 |
| title | `string` | `'请选择'` | 弹层或字段标题 |
| theme | `'tab' \| 'step'` | `'tab'` | tab / step 路径样式 |
| placeholder | `string` | `'请选择'` | 输入或未选择提示 |

### m-cascader Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:show | `(visible: boolean) => void` | 更新弹层显隐 |
| update:modelValue | `(values: Array<string \| number>) => void` | 更新双向绑定值 |
| finish | `(payload: { values: Array<string \| number>; options: MCascaderOption[] }) => void` | 选择完整级联路径 |
| close | `() => void` | 关闭弹层 |

### m-cascader Slots

无。

### m-cascader Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器模拟逐级定位与回显，不发起网络请求；600ms 演示计时器在重置和卸载时清理。MCascaderOption 包含 label:string、value:string|number、children?:MCascaderOption[]，没有 disabled 字段或内置异步加载事件。
