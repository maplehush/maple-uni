<template>
  <div class="phone-demo">
    <DemoSection scene-id="load-more-status" title="加载状态"
      ><MLoadMore v-for="value in statuses" :key="value" :status="value"
    /></DemoSection>
    <DemoSection scene-id="load-more-interactive" title="请求与重试"
      ><p class="demo-caption">{{ status === 'nomore' ? '已加载全部 8 条' : '已加载 4 条；首次请求模拟失败' }}</p>
      <MLoadMore
        :status="status"
        role="button"
        :tabindex="status === 'idle' || status === 'error' ? 0 : -1"
        :aria-disabled="status === 'loading' || status === 'nomore'"
        @load="request(false)"
        @retry="request(true)"
        @keydown.enter.prevent="request(status === 'error')"
    /></DemoSection>
    <DemoSection scene-id="load-more-text" title="自定义文案"
      ><MLoadMore status="nomore" nomore-text="本次内容已全部呈现" /><MLoadMore
        status="idle"
        idle-text="点击继续探索"
        @load="customResult = '已收到继续探索请求'"
      />
      <p class="demo-caption" role="status">{{ customResult }}</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MLoadMore from '../../../../../packages/maple-uni/components/m-load-more/m-load-more.vue';
import { onBeforeUnmount, ref } from 'vue';
const statuses = ['idle', 'loading', 'nomore', 'error'] as const;
const status = ref<(typeof statuses)[number]>('idle');
const customResult = ref('');
let timer: ReturnType<typeof setTimeout> | undefined;
function request(retry: boolean) {
  if (status.value !== 'idle' && status.value !== 'error') return;
  status.value = 'loading';
  timer = setTimeout(() => {
    status.value = retry ? 'nomore' : 'error';
  }, 600);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<style scoped lang="scss">
:deep(.m-load-more--idle),
:deep(.m-load-more--error) {
  cursor: pointer;
}
</style>
