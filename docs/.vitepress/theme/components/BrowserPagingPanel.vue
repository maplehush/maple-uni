<template>
  <div class="browser-paging">
    <div v-if="refreshBanner" class="browser-paging__banner" role="status">{{ refreshBanner }}</div>
    <div v-if="showRefresher || refreshing || complete" class="browser-refresher" :data-variant="refresherVariant">
      <span v-if="complete" class="refresher-check">✓</span
      ><span v-else-if="refresherVariant === 'dots'" class="refresher-dots"><i /><i /><i /></span
      ><span
        v-else
        class="refresher-ring"
        :class="{ detailed: refresherVariant === 'detailed', spinning: refreshing }"
        >{{ !refreshing && refresherVariant === 'detailed' ? '↓' : '' }}</span
      >
      <div>
        <span>{{ complete ? '刷新成功' : refreshing ? '正在刷新...' : '下拉刷新' }}</span
        ><small v-if="showUpdateTime && refresherVariant === 'detailed' && updated">上次更新 {{ updated }}</small>
      </div>
    </div>
    <p v-if="reloading" class="browser-paging__reload" role="status">正在重载，保留原有内容</p>
    <div
      ref="scroll"
      class="demo-local-scroll paging-scroll"
      tabindex="0"
      aria-label="分页列表滚动区"
      @scroll="onScroll"
    >
      <div v-if="skeleton" class="paging-placeholder"><MSkeleton preset="avatar-text" /><MSkeleton :row="2" /></div>
      <MEmpty v-else-if="error" preset="network" description="首屏加载失败"
        ><button class="demo-action" @click="emit('retry')">重新加载</button></MEmpty
      ><MEmpty v-else-if="empty" description="暂无相关数据" />
      <div v-else :class="{ reloading }">
        <slot /><MLoadMore v-if="loadable" :status="loadStatus" @load="request" @retry="emit('retry')" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import MSkeleton from '../../../../packages/maple-uni/components/m-skeleton/m-skeleton.vue';
import MEmpty from '../../../../packages/maple-uni/components/m-empty/m-empty.vue';
import MLoadMore from '../../../../packages/maple-uni/components/m-load-more/m-load-more.vue';
import type { MLoadMoreStatus } from '../../../../packages/maple-uni/components/m-load-more/m-load-more.vue';
const props = withDefaults(
  defineProps<{
    skeleton?: boolean;
    error?: boolean;
    empty?: boolean;
    reloading?: boolean;
    refreshing?: boolean;
    refreshBanner?: string;
    loadable?: boolean;
    loadStatus?: MLoadMoreStatus;
    refresherVariant?: 'detailed' | 'arc' | 'dots';
    showUpdateTime?: boolean;
    showRefresher?: boolean;
  }>(),
  { loadable: true, loadStatus: 'idle', refresherVariant: 'detailed', showUpdateTime: false }
);
const emit = defineEmits<{ load: []; retry: [] }>();
const scroll = ref<HTMLElement>(),
  complete = ref(false),
  updated = ref('');
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  () => props.refreshing,
  (value, previous) => {
    clearTimeout(timer);
    complete.value = false;
    if (!value && previous) {
      updated.value = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      complete.value = true;
      timer = setTimeout(() => {
        complete.value = false;
      }, 450);
    }
  }
);
function request() {
  if (
    props.loadable &&
    props.loadStatus === 'idle' &&
    !props.skeleton &&
    !props.error &&
    !props.empty &&
    !props.refreshing &&
    !props.reloading
  )
    emit('load');
}
function onScroll() {
  const el = scroll.value;
  if (el && el.scrollHeight - el.scrollTop - el.clientHeight <= 16) request();
}
onBeforeUnmount(() => clearTimeout(timer));
defineExpose({
  scrollToTop: () => {
    if (scroll.value) scroll.value.scrollTop = 0;
  },
});
</script>
<style scoped lang="scss">
.browser-paging {
  position: relative;
  min-width: 0;
}
.paging-scroll {
  height: 220px;
}
.browser-paging__banner {
  padding: 8px;
  text-align: center;
  background: rgb(var(--m-primary-rgb) / 12%);
  color: var(--m-primary-color);
  font-size: 12px;
  border-radius: 6px;
  margin-bottom: 8px;
}
.browser-refresher {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  min-height: 54px;
  font-size: 12px;
  color: var(--m-text-color-secondary);
}
.browser-refresher small {
  display: block;
  font-size: 10px;
  margin-top: 3px;
}
.refresher-ring {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid rgb(var(--m-primary-rgb) / 18%);
  border-top-color: var(--m-primary-color);
}
.refresher-ring.detailed:not(.spinning) {
  border: 0;
  font-size: 22px;
}
.refresher-ring.spinning,
[data-variant='arc'] .refresher-ring {
  animation: paging-spin 0.8s linear infinite;
}
.refresher-dots {
  display: flex;
  gap: 4px;
}
.refresher-dots i {
  width: 5px;
  height: 5px;
  background: var(--m-primary-color);
  border-radius: 50%;
  animation: paging-pulse 1s infinite alternate;
}
.refresher-dots i:nth-child(2) {
  animation-delay: 0.15s;
}
.refresher-dots i:nth-child(3) {
  animation-delay: 0.3s;
}
.refresher-check {
  color: var(--m-primary-color);
  font-size: 22px;
}
.paging-placeholder {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.reloading {
  opacity: 0.5;
  pointer-events: none;
}
.browser-paging__reload {
  margin: 0 0 8px;
  font-size: 12px;
  color: var(--m-primary-color);
}
@keyframes paging-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes paging-pulse {
  from {
    opacity: 0.25;
    transform: translateY(2px);
  }
  to {
    opacity: 1;
    transform: translateY(-2px);
  }
}
</style>
