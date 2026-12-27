---
title: PagingList 分页列表
description: "`m-paging-list` 组合原生滚动、刷新、分页和首屏状态，业务请求可交给 `usePagingList<T>`。"
component: paging-list
---

# PagingList 分页列表

`m-paging-list` 组合原生滚动、刷新、分页和首屏状态，业务请求可交给 `usePagingList<T>`。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 分页加载

首屏、点击或触底追加、没有更多形成独立闭环。引擎完整示例见下方章节。

<DemoCard scene-id="paging-list-basic" title="分页加载">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const status = ref<'idle' | 'loading' | 'nomore' | 'error'>('idle');
const list = ref([1, 2, 3, 4]);
async function load() {
  if (status.value !== 'idle') return;
  status.value = 'loading';
  list.value = [...list.value, ...Array.from({ length: 4 }, (_, i) => list.value.length + i + 1)];
  status.value = list.value.length >= 12 ? 'nomore' : 'idle';
}
</script>
<template>
  <m-paging-list mode="embedded" height="440rpx" :refreshable="false" :load-status="status" :count="list.length" @load="load">
    <m-cell v-for="item in list" :key="item" :title="`条目 #${item}`" />
  </m-paging-list>
</template>
```

</DemoCard>

### 仅刷新模式

loadable=false 隐藏分页入口并停止触底分页，仍可刷新。

<DemoCard scene-id="paging-list-refresh-only" title="仅刷新模式">

```vue
<script setup lang="ts">
import { onMounted, reactive } from 'vue';
import { usePagingList } from 'maple-uni';
interface Item { id: number; title: string; }
const paging = reactive(usePagingList<Item>({
  pageSize: 4,
  fetcher: async () => ({ items: Array.from({ length: 4 }, (_, i) => ({ id: i, title: `仅刷新条目 #${i + 1}` })), hasMore: false, bannerText: '内容已更新' }),
}));
onMounted(() => { void paging.init(); });
</script>
<template>
  <m-button :loading="paging.refreshing" @click="paging.refresh">模拟刷新</m-button>
  <m-paging-list v-bind="paging.pagingProps" :loadable="false" mode="embedded" height="440rpx" @refresh="paging.refresh" @empty-action="paging.retry">
    <m-cell v-for="item in paging.list" :key="item.id" :title="item.title" />
  </m-paging-list>
</template>
```

</DemoCard>

### 刷新头风格

detailed / arc / dots 均为纯 CSS，更新时间默认关闭且仅 detailed 使用。

<DemoCard scene-id="paging-list-variants" title="刷新头风格">

```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
const variant = ref<'detailed' | 'arc' | 'dots'>('detailed');
const showTime = ref(false);
const refreshing = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;
function refresh() {
  if (refreshing.value) return;
  refreshing.value = true;
  timer = setTimeout(() => { refreshing.value = false; }, 600);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <m-segmented v-model="variant" :options="[{ label: '详细', value: 'detailed' }, { label: '圆弧', value: 'arc' }, { label: '三点', value: 'dots' }]" />
  <m-switch v-model="showTime" />
  <m-button :loading="refreshing" @click="refresh">模拟刷新</m-button>
  <m-paging-list mode="embedded" height="440rpx" :loadable="false" :refreshing="refreshing" :refresher-variant="variant" :show-update-time="showTime" @refresh="refresh">
    <m-cell title="下拉体验刷新头" />
  </m-paging-list>
</template>
```

</DemoCard>

### 首屏与重载状态

骨架优先于错误、错误优先于空态；重载时保留旧列表。

<DemoCard scene-id="paging-list-states" title="首屏与重载状态">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const state = ref('normal');
const options = [{ label: '正常', value: 'normal' }, { label: '骨架', value: 'skeleton' }, { label: '空态', value: 'empty' }, { label: '失败', value: 'error' }, { label: '重载', value: 'reloading' }];
</script>
<template>
  <m-segmented v-model="state" :options="options" />
  <m-paging-list mode="embedded" height="440rpx" :loadable="false" :skeleton="state === 'skeleton'" :error="state === 'error'" :empty="state === 'empty'" :reloading="state === 'reloading'" @empty-action="state = 'normal'">
    <m-cell v-for="i in 6" :key="i" :title="`保留的列表内容 #${i}`" />
  </m-paging-list>
</template>
```

</DemoCard>

## API

### m-paging-list Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| mode | `MPagingListMode` | `'viewport'` | viewport / embedded / page |
| height | `string \| number` | `''` | 纵向或嵌入式容器高度，数字默认 rpx |
| headerOffset | `number \| string` | `0` | 头部避让；数字为 px，字符串支持 rpx/px |
| enableBackToTop | `boolean` | `true` | 原生滚动区允许系统回顶 |
| lowerThreshold | `number` | `80` | 触底阈值，px |
| showScrollbar | `boolean` | `false` | 显示原生滚动条 |
| backTop | `boolean` | `false` | 显示回顶按钮 |
| backTopThreshold | `number` | `260` | 回顶显示阈值，px |
| refreshable | `boolean` | `true` | 允许下拉刷新 |
| refreshing | `boolean` | `false` | 由业务控制的刷新状态 |
| refresherThreshold | `number` | `64` | 下拉触发阈值，px，最小 1 |
| refresherVariant | `MPagingListRefresherVariant` | `'detailed'` | 刷新头风格：detailed / arc / dots |
| refresherBackground | `string` | `'transparent'` | 原生刷新区域背景 |
| refresherCompleteDelay | `number` | `450` | 成功状态停留时长，ms，0 为直接结束 |
| showCompleteIcon | `boolean` | `true` | 刷新成功时展示对勾 |
| showUpdateTime | `boolean` | `false` | 仅 detailed 风格显示上次更新时间，默认关闭 |
| pullingText | `string` | `'下拉刷新'` | 下拉提示 |
| readyText | `string` | `'松开立即刷新'` | 达到阈值的提示 |
| refreshingText | `string` | `'正在刷新...'` | 刷新中提示 |
| completeText | `string` | `'刷新成功'` | 刷新成功提示 |
| refreshBanner | `string` | `''` | 刷新结果轻提示，自动隐藏 |
| haptics | `boolean` | `true` | 达到刷新阈值时尝试轻振动 |
| loadable | `boolean` | `true` | 允许分页，false 为仅刷新模式 |
| autoLoad | `boolean` | `true` | 触底自动加载；false 仍可点击加载 |
| loadStatus | `MLoadMoreStatus` | `'idle'` | idle / loading / nomore / error |
| idleText | `string` | `'上拉或点击加载更多'` | 空闲提示 |
| loadingText | `string` | `'正在加载更多...'` | 加载提示 |
| noMoreText | `string` | `'没有更多内容了'` | 没有更多提示 |
| errorText | `string` | `'加载失败，'` | 加载更多失败描述 |
| count | `number` | `0` | 当前条数，配合 minCountToShowNoMore |
| minCountToShowNoMore | `number` | `0` | 不足此条数时隐藏 nomore 提示，0 不限制 |
| error | `boolean` | `false` | 首屏失败；优先级在骨架之后、空态之前 |
| skeleton | `boolean` | `false` | 首屏骨架，优先级最高 |
| empty | `boolean` | `false` | 空态 |
| reloading | `boolean` | `false` | 保留现有内容并降低透明度，防止重载闪白 |
| emptyPreset | `'default' \| 'network' \| 'search'` | `'default'` | default / network / search |
| emptyDescription | `string` | `'暂无相关数据'` | 空态说明 |
| errorDescription | `string` | `'加载失败，请检查网络'` | 首屏失败说明 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-paging-list Events

| 事件 | 参数签名 | 说明 |
| --- | --- | --- |
| refresh | `(payload: { source: 'pull' }) => void` | 原生下拉刷新 |
| load | `(payload: { source: 'scroll' \| 'tap' }) => void` | 允许加载且为 idle 时触底或点击 |
| retry | `(payload: { source: 'load-more' }) => void` | 分页失败时点击重试 |
| empty-action | `() => void` | 默认首屏失败按钮点击 |
| scroll | `(payload: { scrollTop: number; scrollHeight?: number }) => void` | 滚动更新 |

### m-paging-list Slots

| 插槽 | 说明 |
| --- | --- |
| default | 正常列表内容 |
| header | 非 page 模式顶部固定区 |
| footer | 非 page 模式底部固定区 |
| skeleton | 首屏骨架，覆盖默认骨架 |
| empty-action | 空态操作区 |
| error-action | 首屏失败操作区，覆盖重新加载按钮 |

### m-paging-list Expose

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| scrollToTop | `(animated?: boolean) => void` | 回顶，animated 默认 true |
| onRefresherRefresh | `() => void` | 手动触发刷新入口 |
| onScrollToLower | `() => void` | page 模式可接入页面触底 |
| onScroll | `(event: unknown) => void` | page 模式可接入页面滚动数据 |

## `usePagingList<T>` 组合式引擎

引擎通过泛型约束业务条目，返回的 Ref 与 computed 包在 reactive 中，模板可直接使用 `paging.list` 和 `v-bind="paging.pagingProps"`。下面示例使用本地数据模拟接口，首次调用在挂载后执行，事件处理形成完整分页闭环。

```vue
<script setup lang="ts">
import { onMounted, reactive } from 'vue';
import { usePagingList } from 'maple-uni';
interface Item { id: number; title: string; }
const source: Item[] = Array.from({ length: 23 }, (_, i) => ({ id: i + 1, title: `列表条目 #${i + 1}` }));
const paging = reactive(usePagingList<Item>({
  pageSize: 5,
  initialPage: 1,
  immediate: false,
  minCountToShowNoMore: 3,
  fetcher: async ({ page, pageSize }) => ({
    items: source.slice((page - 1) * pageSize, page * pageSize),
    total: source.length,
    bannerText: '列表已更新',
  }),
}));
onMounted(() => { void paging.init(); });
</script>
<template>
  <m-paging-list
    v-bind="paging.pagingProps"
    mode="embedded"
    height="600rpx"
    :min-count-to-show-no-more="3"
    @refresh="paging.refresh"
    @load="paging.loadMore"
    @retry="paging.retry"
    @empty-action="paging.retry"
  >
    <m-cell v-for="item in paging.list" :key="item.id" :title="item.title" />
  </m-paging-list>
</template>
```

### 配置项

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| pageSize | `number` | `15` | 每页条数 |
| initialPage | `number` | `1` | 起始页，内部向下取整且最小 0 |
| immediate | `boolean` | `false` | 创建时立即 init；文档站建议在挂载后 init |
| minCountToShowNoMore | `number` | `0` | 不足阈值时 loadStatus 保持 idle，但内部已停止分页；组件同名参数仅隐藏传入的 nomore 状态 |
| fetcher | `(params: { page: number; pageSize: number }) => Promise<UsePagingListResult<T>>` | 必填 | 返回 items 及可选 hasMore、total、bannerText |

`UsePagingListResult<T>`：`items: T[]` 必填；`hasMore?: boolean` 优先决定是否继续分页；否则先按 total，再按本页是否满 pageSize 推导。空 items 总是结束分页。`bannerText?: string` 用于刷新成功轻提示。

### 状态返回值

| 返回值 | 类型 | 说明 |
| --- | --- | --- |
| list | `Ref<T[]>` | 完整条目列表 |
| pages | `Ref<T[][]>` | 分页切片 |
| page | `Ref<number>` | 当前页 |
| totalCount | `Ref<number>` | 已加载条数 |
| serverTotal | `Ref<number 或 undefined>` | 服务端总数 |
| total | `ComputedRef<number>` | 优先服务端总数，否则当前条数 |
| skeleton / reloading / refreshing | `Ref<boolean>` | 首屏 / 保留内容重载 / 刷新标志 |
| loadStatus | `Ref<MLoadMoreStatus>` | 分页状态 |
| empty | `ComputedRef<boolean>` | 非首屏加载、非首屏错误且列表为空 |
| firstError | `Ref<boolean>` | 首屏错误 |
| refreshBanner | `Ref<string>` | 自动清理的刷新结果提示 |
| pagingProps | `ComputedRef<object>` | refreshing、loadStatus、skeleton、reloading、empty、error、count、refreshBanner 的组件绑定对象 |

### 操作返回值

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| init | `() => Promise<void>` | 首屏加载 |
| refresh | `() => Promise<void>` | 请求起始页，替换成功后显示刷新横幅 |
| reload | `() => Promise<void>` | 请求起始页；已有内容时标记 reloading 并保留内容 |
| loadMore | `() => Promise<void>` | 未忙碌且仍有更多时加载下一页 |
| retry | `() => Promise<void>` | 重试首屏或上次失败页 |
| reset | `() => void` | 清空数据、分页及横幅，使旧请求结果失效，可再次 init |
| dispose | `() => void` | 终止引擎、使旧结果失效并清理计时器，之后不可再次请求 |

引擎已注册 onBeforeUnmount(dispose)。reset/dispose 会忽略旧请求结果，但不主动中止业务 fetcher 的网络请求；请求取消由业务负责。浏览器模拟请求的计时器也在卸载时取消并释放未完成的 Promise。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

微信与支付宝使用原生 scroll-view 下拉、触底和滚动事件。page 模式使用页面滚动，需要业务接入 onReachBottom/onPageScroll/onPullDownRefresh；header/footer 在 page 模式不渲染。浏览器用按钮与真实局部滚动模拟输入，复用实际分页引擎；不模拟原生手势和振动。所有模拟请求、成功态和横幅计时器在卸载与手机重置时清理。
