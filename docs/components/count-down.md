---
title: CountDown 倒计时
description: "`m-count-down` 根据 Date.now() 时间差校正剩余时长，支持格式、主题与命令控制。"
component: count-down
---

# CountDown 倒计时

`m-count-down` 根据 Date.now() 时间差校正剩余时长，支持格式、主题与命令控制。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 标准格式

time 单位是毫秒；millisecond 与格式中的 SSS 配合展示毫秒。

<DemoCard scene-id="count-down-basic" title="标准格式">

```vue
<template>
  <m-count-down :time="3661000" format="HH:mm:ss" />
  <m-count-down :time="10900" millisecond format="ss.SSS" />
</template>
```

</DemoCard>

### 主题

square 显示主色方块，round 显示圆形时间块。

<DemoCard scene-id="count-down-theme" title="主题">

```vue
<template>
  <m-count-down :time="3661000" theme="square" />
  <m-count-down :time="3661000" theme="round" />
</template>
```

</DemoCard>

### 命令控制

autoStart=false 时，reset 只复位，不会自动开始。

<DemoCard scene-id="count-down-control" title="命令控制">

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { MCountDownExpose } from 'maple-uni';
const counter = ref<MCountDownExpose>();
const result = ref('等待开始');
</script>
<template>
  <m-count-down ref="counter" :time="10000" :auto-start="false" millisecond format="ss.SSS" @finish="result = '倒计时已结束'" />
  <m-button @click="counter?.start(); result = '计时中'">开始</m-button>
  <m-button @click="counter?.pause(); result = '已暂停'">暂停</m-button>
  <m-button @click="counter?.reset(); result = '已重置为 10 秒'">重置</m-button>
  <m-text :text="result" />
</template>
```

</DemoCard>

## API

### m-count-down Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| time | `number` | `0` | 初始倒计时时长，ms |
| format | `string` | `'HH:mm:ss'` | 格式标记：DD / HH / mm / ss / SSS / SS |
| autoStart | `boolean` | `true` | 初始化和 reset 时自动开始 |
| millisecond | `boolean` | `false` | 启用约 33ms 更新，否则约 200ms |
| theme | `MCountDownTheme` | `'default'` | default / square / round |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-count-down Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| change | `(timeData: MCountDownTimeData) => void` | 每次实际计时更新时触发 |
| finish | `() => void` | 计时到 0 后触发一次 |

### m-count-down Slots

| 插槽 | 说明 |
| --- | --- |
| default | 作用域 { timeData: MCountDownTimeData }，覆盖内置排版 |

### m-count-down Expose

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| start | `() => void` | 继续剩余时间，已运行或到 0 时忽略 |
| pause | `() => void` | 暂停并记录真实剩余时长 |
| reset | `(nextTime?: number) => void` | 复位为 nextTime 或 time；autoStart=true 时自动开始 |

### MCountDownTimeData

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| days | `number` | 天数 |
| hours | `number` | 除天数外的小时 |
| minutes | `number` | 分钟 |
| seconds | `number` | 秒 |
| milliseconds | `number` | 当前秒内毫秒 |

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器直接复用真实组件。组件在卸载时停止计时，手机顶部重置通过重建演示触发相同清理。default 格式不含 DD 时，天数折算到 HH；块状主题按 days/hours 显示。不要用固定减一代替时间戳差值。
