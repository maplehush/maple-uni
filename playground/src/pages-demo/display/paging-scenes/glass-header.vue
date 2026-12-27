<template>
  <m-config-provider :theme="theme.state.mode" :theme-vars="theme.themeVars.value">
    <m-navbar title="毛玻璃透底顶栏" variant="glass" :fixed="true" :placeholder="false" :left-arrow="true" />
    <m-paging-list
      v-bind="paging.pagingProps.value"
      mode="viewport"
      :header-offset="navTotalHeight"
      :refresher-variant="variant"
      :back-top="true"
      :back-top-threshold="120"
      @refresh="paging.refresh"
      @load="paging.loadMore"
      @retry="paging.retry"
      @empty-action="paging.retry"
    >
      <view class="glass-intro">
        <text class="glass-intro__title">内容穿过顶栏，刷新轻盈浮现</text>
        <text class="scene-tip">下拉刷新时显示悬浮胶囊，完成横幅自动避让。</text>
        <m-segmented v-model="variant" :options="variantOptions" size="small" />
        <m-button size="small" color="primary" @click="paging.refresh">刷新并查看横幅</m-button>
      </view>
      <view v-for="item in paging.list.value" :key="item.id" class="scene-row"
        ><view class="scene-row__copy"
          ><text class="scene-row__title">{{ item.title }}</text
          ><text class="scene-tip">滚动查看顶栏透底效果</text></view
        ><m-tag theme="primary" size="small">{{ item.tag }}</m-tag></view
      >
    </m-paging-list>
  </m-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { getNavMetrics, usePagingList, type MPagingListRefresherVariant, type MSegmentedOption } from 'maple-uni';
import { useDemoTheme } from '../../../stores/theme';
import { fetchScenePage, type SceneItem } from './shared';
const theme = useDemoTheme();
const navTotalHeight = getNavMetrics().totalHeight;
const variant = ref<MPagingListRefresherVariant>('detailed');
const variantOptions: MSegmentedOption[] = [
  { label: '详细', value: 'detailed' },
  { label: '圆弧', value: 'arc' },
  { label: '三点', value: 'dots' },
];
const paging = usePagingList<SceneItem>({ pageSize: 8, immediate: true, fetcher: fetchScenePage });
</script>

<style lang="scss" scoped>
@use './shared';

.glass-intro {
  margin: 24rpx;
  padding: 32rpx;
  border-radius: 24rpx;
  background: linear-gradient(135deg, var(--m-primary-color-light), var(--m-bg-color-container));
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.glass-intro__title {
  font-size: 34rpx;
  font-weight: 700;
}
</style>
