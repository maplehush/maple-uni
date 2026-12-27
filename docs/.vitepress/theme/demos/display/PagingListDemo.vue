<template>
  <div class="phone-demo">
    <DemoSection scene-id="paging-list-basic" title="分页加载" desc="首屏 → 点击或触底加载 → 没有更多"
      ><button class="demo-action paging-action" @click="basic.reload">重新加载列表</button
      ><BrowserPagingPanel v-bind="basic.pagingProps" @load="basic.loadMore" @retry="basic.retry"
        ><div v-for="item in basic.list" :key="item.id" class="demo-list-row">{{ item.title }}</div></BrowserPagingPanel
      >
      <p class="demo-caption" role="status">共 {{ basic.list.length }} 条 · 第 {{ basic.page }} 页</p></DemoSection
    >
    <DemoSection scene-id="paging-list-refresh-only" title="仅刷新模式" desc="loadable=false，不显示底部加载入口"
      ><button class="demo-action paging-action" :disabled="refreshOnly.refreshing" @click="refreshOnly.refresh">
        模拟刷新</button
      ><BrowserPagingPanel v-bind="refreshOnly.pagingProps" :loadable="false" @retry="refreshOnly.retry"
        ><div v-for="item in refreshOnly.list" :key="item.id" class="demo-list-row">
          {{ item.title }}
        </div></BrowserPagingPanel
      ></DemoSection
    >
    <DemoSection scene-id="paging-list-variants" title="刷新头风格"
      ><div class="demo-choices">
        <button v-for="value in variants" :key="value" :aria-pressed="variant === value" @click="variant = value">
          {{ value }}
        </button>
      </div>
      <label class="demo-field"
        >显示更新时间（默认关闭）<input v-model="showTime" type="checkbox" aria-label="显示更新时间" /></label
      ><button class="demo-action paging-action" :disabled="variantPaging.refreshing" @click="variantPaging.refresh">
        演示刷新头</button
      ><BrowserPagingPanel
        v-bind="variantPaging.pagingProps"
        :loadable="false"
        :refresher-variant="variant"
        :show-update-time="showTime"
        show-refresher
        @retry="variantPaging.retry"
        ><div v-for="item in variantPaging.list" :key="item.id" class="demo-list-row">
          {{ item.title }}
        </div></BrowserPagingPanel
      ></DemoSection
    >
    <DemoSection scene-id="paging-list-states" title="首屏与重载状态"
      ><div class="demo-choices">
        <button
          v-for="state in states"
          :key="state.value"
          :aria-pressed="displayState === state.value"
          @click="displayState = state.value"
        >
          {{ state.label }}
        </button>
      </div>
      <BrowserPagingPanel
        :skeleton="displayState === 'skeleton'"
        :error="displayState === 'error'"
        :empty="displayState === 'empty'"
        :reloading="displayState === 'reloading'"
        :loadable="false"
        @retry="displayState = 'normal'"
        ><div v-for="i in 6" :key="i" class="demo-list-row">保留的列表内容 #{{ i }}</div></BrowserPagingPanel
      ></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { usePagingList } from '../../../../../packages/maple-uni/common/composables/usePagingList';
import type {
  UsePagingListParams,
  UsePagingListResult,
} from '../../../../../packages/maple-uni/common/composables/usePagingList';
import BrowserPagingPanel from '../../components/BrowserPagingPanel.vue';
interface Item {
  id: number;
  title: string;
}
const requests = new Map<ReturnType<typeof setTimeout>, () => void>();
function fetcher(prefix: string, total: number) {
  return ({ page, pageSize }: UsePagingListParams) =>
    new Promise<UsePagingListResult<Item>>((resolve) => {
      const timer = setTimeout(() => {
        requests.delete(timer);
        const start = (page - 1) * pageSize;
        const items = Array.from({ length: Math.max(0, Math.min(pageSize, total - start)) }, (_, i) => ({
          id: start + i,
          title: `${prefix} #${start + i + 1}`,
        }));
        resolve({ items, total, bannerText: `已更新 ${items.length} 条内容` });
      }, 500);
      requests.set(timer, () => {
        clearTimeout(timer);
        resolve({ items: [], hasMore: false });
      });
    });
}
const basic = reactive(usePagingList<Item>({ pageSize: 4, fetcher: fetcher('分页列表条目', 12) }));
const refreshOnly = reactive(usePagingList<Item>({ pageSize: 4, fetcher: fetcher('仅刷新内容', 4) }));
const variantPaging = reactive(usePagingList<Item>({ pageSize: 4, fetcher: fetcher('刷新头示例', 4) }));
const variants = ['detailed', 'arc', 'dots'] as const;
const variant = ref<(typeof variants)[number]>('detailed'),
  showTime = ref(false);
const states = [
  { value: 'normal', label: '正常' },
  { value: 'skeleton', label: '骨架' },
  { value: 'empty', label: '空态' },
  { value: 'error', label: '首屏失败' },
  { value: 'reloading', label: '重载防闪白' },
];
const displayState = ref('normal');
onMounted(() => {
  void basic.init();
  void refreshOnly.init();
  void variantPaging.init();
});
onBeforeUnmount(() => {
  for (const cancel of requests.values()) cancel();
  requests.clear();
});
</script>
<style scoped lang="scss">
.paging-action {
  margin-bottom: 12px;
}
</style>
