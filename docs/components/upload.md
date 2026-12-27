---
title: Upload 上传
description: "`m-upload` 负责本地文件选择、预览和状态展示，不内置服务器上传。"
component: upload
---

# Upload 上传

`m-upload` 负责本地文件选择、预览和状态展示，不内置服务器上传。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 添加与删除

小程序选择得到临时文件，文件数组由 v-model 管理。

<DemoCard scene-id="upload-basic" title="添加与删除">

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { MUploadFile } from 'maple-uni';
const files = ref<MUploadFile[]>([]);
</script>
<template><m-upload v-model="files" :max-count="3" /></template>
```

</DemoCard>

### 文件状态

status 为 done / uploading / failed，状态由业务控制，retry 只发出通知。

<DemoCard scene-id="upload-status" title="文件状态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { MUploadFile } from 'maple-uni';
const files = ref<MUploadFile[]>([
  { url: '/static/demo/album-1.jpg', status: 'done' },
  { url: '/static/demo/album-2.jpg', status: 'uploading' },
  { url: '/static/demo/album-3.jpg', status: 'failed' },
]);
function retry({ index }: { index: number }) { files.value[index].status = 'uploading'; }
</script>
<template><m-upload v-model="files" retryable @retry="retry" /></template>
```

</DemoCard>

### 数量限制

maxCount 控制总数，maxSelectCount 限制单次选择，maxSize 单位为字节。

<DemoCard scene-id="upload-limit" title="数量限制">

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { MUploadFile } from 'maple-uni';
const files = ref<MUploadFile[]>([]);
</script>
<template><m-upload v-model="files" :max-count="2" :max-select-count="1" :max-size="2 * 1024 * 1024" /></template>
```

</DemoCard>

## API

### m-upload Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `MUploadFile[]` | `[]` | 受控值，配合 v-model |
| maxCount | `number` | `9` | 最多文件数 |
| retryable | `boolean` | `false` | 失败文件允许点击重试 |
| maxSize | `number` | `0` | 单文件最大字节数，0 不限制 |
| maxSelectCount | `number` | `9` | 单次最大选择数，仍受剩余数量与原生 9 张限制 |
| disabled | `boolean` | `false` | 禁用交互 |
| deletable | `boolean` | `true` | 显示删除入口；上传中不显示 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-upload Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| update:modelValue | `(files: MUploadFile[]) => void` | 更新双向绑定值 |
| add | `(files: MUploadFile[]) => void` | 新增本地临时文件 |
| retry | `(payload: { index: number; file: MUploadFile }) => void` | 点击失败文件重试 |
| oversize | `(files: MUploadFile[]) => void` | 所选文件超出 maxSize |
| remove | `(payload: { index: number; file: MUploadFile }) => void` | 删除文件 |

### m-upload Slots

无。

### m-upload Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

当前源码调用 uni.chooseImage 与 uni.previewImage，没有 chooseMedia 调用或服务器上传实现。浏览器点击加号仅添加仓库内占位图，600ms 后标记完成，支持屏内预览、删除与重试，不选择用户文件、不发送上传请求。MUploadFile 含 url:string、size?:number（字节）、status?:done/uploading/failed。
