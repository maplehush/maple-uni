<template>
  <DemoPage
    :title="meta.name"
    :subtitle="meta.title"
    :header-title="`${meta.name} ${meta.title}`"
    :header-tag="meta.tag"
    :header-desc="meta.desc"
    :white-canvas="true"
  >
    <!-- Empty -->
    <template v-if="id === 'empty'">
      <DemoBlock title="默认空态" index="01">
        <m-empty preset="default" description="暂无相关数据" />
      </DemoBlock>

      <DemoBlock title="搜索无结果" index="02">
        <m-empty preset="search" description="换个关键词试试吧" />
      </DemoBlock>

      <DemoBlock title="弱网带操作按钮" index="03">
        <m-empty preset="network" description="网络连接异常">
          <m-button size="small" color="primary">重新加载</m-button>
        </m-empty>
      </DemoBlock>
    </template>

    <!-- Skeleton -->
    <template v-else-if="id === 'skeleton'">
      <DemoBlock title="全局开关与动效模式" index="01">
        <view class="demo-row"
          ><m-switch v-model="skeletonLoading" /><text class="demo-tip">{{
            skeletonLoading ? '骨架占位中' : '已展示真实内容'
          }}</text></view
        >
        <m-segmented v-model="skeletonAnimation" :options="skeletonAnimationOptions" />
      </DemoBlock>
      <DemoBlock title="纯文本段落" index="02">
        <m-skeleton :loading="skeletonLoading" :animation="skeletonAnimation" preset="text" :row="3"
          ><m-cell title="Maple Uni" description="文字内容已加载完成"
        /></m-skeleton>
      </DemoBlock>
      <DemoBlock title="头像图文" index="03">
        <m-skeleton :loading="skeletonLoading" :animation="skeletonAnimation" preset="avatar-text" :row="3"
          ><m-cell title="Maple Uni" description="头像图文内容已加载完成" icon="user"
        /></m-skeleton>
      </DemoBlock>
      <DemoBlock title="封面卡片与双列网格" index="04">
        <m-skeleton :loading="skeletonLoading" :animation="skeletonAnimation" preset="card"
          ><m-cell title="封面卡片" description="卡片内容已加载完成" icon="image-off"
        /></m-skeleton>
        <m-skeleton :loading="skeletonLoading" :animation="skeletonAnimation" preset="grid"
          ><view class="loaded-grid"><m-cell title="内容一" /><m-cell title="内容二" /></view
        ></m-skeleton>
      </DemoBlock>
    </template>

    <!-- LoadMore -->
    <template v-else-if="id === 'load-more'">
      <DemoBlock title="切换状态" index="01">
        <view class="demo-row">
          <m-button
            v-for="item in loadStates"
            :key="item.value"
            size="small"
            color="primary"
            :variant="loadStatus === item.value ? 'solid' : 'light'"
            @click="selectLoadStatus(item.value)"
            >{{ item.label }}</m-button
          >
        </view>
        <view class="load-list">
          <m-cell v-for="n in loadCount" :key="n" :title="`列表条目 ${n}`" value="内容已加载" />
          <m-load-more :status="loadStatus" @load="loadMore" @retry="loadMore" />
        </view>
      </DemoBlock>
      <DemoBlock title="四态静态一览" index="02">
        <m-load-more status="idle" @load="showLoadEvent('已触发加载回调')" />
        <m-load-more status="loading" />
        <m-load-more status="nomore" />
        <m-load-more status="error" @retry="showLoadEvent('已触发重试回调')" />
      </DemoBlock>
    </template>

    <m-toast v-model:show="toastShow" theme="info" :title="toastTitle" />
  </DemoPage>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app';
import { computed, onBeforeUnmount, ref } from 'vue';
import type { MLoadMoreStatus, MSegmentedOption, MSkeletonAnimation } from 'maple-uni';
import DemoBlock from '../../components/DemoBlock.vue';
import DemoPage from '../../components/DemoPage.vue';
import { findComponentMeta } from '../../registry';

const id = ref('empty');
const meta = computed(() => findComponentMeta('status', id.value)!);
const skeletonLoading = ref(true);
const toastShow = ref(false);
const toastTitle = ref('');
const skeletonAnimation = ref<MSkeletonAnimation>('shimmer');
const skeletonAnimationOptions: MSegmentedOption[] = [
  { label: 'shimmer 扫光', value: 'shimmer' },
  { label: 'pulse 呼吸', value: 'pulse' },
  { label: 'none 静态', value: 'none' },
];
const loadStatus = ref<MLoadMoreStatus>('idle');
const loadCount = ref(3);
const loadStates: Array<{ label: string; value: MLoadMoreStatus }> = [
  { label: '待加载', value: 'idle' },
  { label: '加载中', value: 'loading' },
  { label: '无更多', value: 'nomore' },
  { label: '加载失败', value: 'error' },
];
let loadTimer: ReturnType<typeof setTimeout> | null = null;
function clearLoadTimer() {
  if (loadTimer) clearTimeout(loadTimer);
  loadTimer = null;
}
function selectLoadStatus(status: MLoadMoreStatus) {
  clearLoadTimer();
  loadStatus.value = status;
}
function loadMore() {
  if (loadStatus.value === 'loading' || loadStatus.value === 'nomore') return;
  loadStatus.value = 'loading';
  loadTimer = setTimeout(() => {
    loadTimer = null;
    loadCount.value += 3;
    loadStatus.value = loadCount.value >= 12 ? 'nomore' : 'idle';
  }, 600);
}
onBeforeUnmount(clearLoadTimer);

onLoad((query) => {
  if (query?.id) id.value = String(query.id);
});

function showLoadEvent(title: string) {
  toastTitle.value = title;
  toastShow.value = true;
}
</script>

<style lang="scss" scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20rpx;
}

.demo-tip {
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
}

.loaded-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20rpx;
}

.load-list {
  overflow: hidden;
  border: 2rpx solid var(--m-border-level-1-color);
  border-radius: 20rpx;
}
</style>
