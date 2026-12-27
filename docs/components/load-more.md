---
title: LoadMore 加载更多
description: "`m-load-more` 根据受控状态显示加载与重试入口，本身不执行请求。"
component: load-more
---

# LoadMore 加载更多

`m-load-more` 根据受控状态显示加载与重试入口，本身不执行请求。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 加载状态

四种状态分别为 idle / loading / nomore / error。

<DemoCard scene-id="load-more-status" title="加载状态">

```vue
<template>
  <m-load-more status="idle" />
  <m-load-more status="loading" />
  <m-load-more status="nomore" />
  <m-load-more status="error" />
</template>
```

</DemoCard>

### 请求与重试

首次模拟请求 600ms 后失败，再次重试成功到底；卸载清理计时器。

<DemoCard scene-id="load-more-interactive" title="请求与重试">

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import type { MLoadMoreStatus } from 'maple-uni';
const status = ref<MLoadMoreStatus>('idle');
let timer: ReturnType<typeof setTimeout> | undefined;
function request(retry: boolean) {
  if (status.value !== 'idle' && status.value !== 'error') return;
  status.value = 'loading';
  timer = setTimeout(() => { status.value = retry ? 'nomore' : 'error'; }, 600);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <m-load-more :status="status" @load="request(false)" @retry="request(true)" />
</template>
```

</DemoCard>

### 自定义文案

各状态文案分别配置，重试文字与错误描述也是独立属性。

<DemoCard scene-id="load-more-text" title="自定义文案">

```vue
<template>
  <m-load-more status="nomore" nomore-text="本次内容已全部呈现" />
  <m-load-more status="error" error-text="网络繁忙，" retry-text="重新请求" />
</template>
```

</DemoCard>

## API

### m-load-more Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| status | `'idle' \| 'loading' \| 'nomore' \| 'error'` | `'idle'` | 当前状态 |
| idleText | `string` | `'上拉或点击加载更多'` | 空闲提示 |
| loadingText | `string` | `'正在加载更多...'` | 加载提示 |
| nomoreText | `string` | `'已经到底啦'` | 到底提示 |
| errorText | `string` | `'加载失败，'` | 失败提示 |
| retryText | `string` | `'点击重试'` | 重试提示 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-load-more Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| load | `() => void` | idle 状态点击 |
| retry | `() => void` | error 状态点击 |

### m-load-more Slots

无。

### m-load-more Expose

无公开实例方法。


## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

loading 与 nomore 状态不发出请求事件。浏览器使用相同组件和模拟计时器；点击重置会回到 idle 并清理旧请求。
