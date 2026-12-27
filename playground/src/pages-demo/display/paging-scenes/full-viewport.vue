<template>
  <m-config-provider :theme="theme.state.mode" :theme-vars="theme.themeVars.value">
    <m-paging-list
      v-bind="paging.pagingProps.value"
      mode="viewport"
      :refreshable="refreshable"
      :loadable="loadable"
      :refresher-variant="variant"
      :show-update-time="showUpdateTime"
      :show-complete-icon="showCompleteIcon"
      :back-top="true"
      :back-top-threshold="120"
      @refresh="paging.refresh"
      @load="paging.loadMore"
      @retry="paging.retry"
      @empty-action="paging.retry"
    >
      <template #header>
        <m-navbar title="全屏三段式" variant="solid" :left-arrow="true" :fixed="false" :placeholder="false" />
        <view class="scene-controls">
          <m-segmented v-model="variant" :options="variantOptions" size="small" />
          <view class="scene-switches">
            <view class="scene-toggle"><m-switch v-model="refreshable" size="small" /><text>下拉刷新</text></view>
            <view class="scene-toggle"
              ><m-switch v-model="loadable" size="small" /><text>上拉分页（关则仅刷新）</text></view
            >
            <view class="scene-toggle"><m-switch v-model="showUpdateTime" size="small" /><text>更新时间</text></view>
            <view class="scene-toggle"><m-switch v-model="showCompleteIcon" size="small" /><text>完成对勾</text></view>
          </view>
        </view>
      </template>
      <view v-for="item in paging.list.value" :key="item.id" class="scene-row">
        <view class="scene-row__copy"
          ><text class="scene-row__title">{{ item.title }}</text
          ><text class="scene-tip">下拉刷新，触底加载下一页</text></view
        >
        <m-tag theme="primary" size="small">{{ item.tag }}</m-tag>
      </view>
      <template #footer
        ><view class="scene-footer"
          ><text class="scene-tip">共 {{ paging.totalCount.value }} 条 · 第 {{ paging.page.value }} 页</text
          ><m-button size="small" color="primary" variant="light" @click="paging.refresh">刷新列表</m-button></view
        ></template
      >
    </m-paging-list>
  </m-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { usePagingList, type MPagingListRefresherVariant, type MSegmentedOption } from 'maple-uni';
import { useDemoTheme } from '../../../stores/theme';
import { fetchScenePage, type SceneItem } from './shared';
const theme = useDemoTheme();
const refreshable = ref(true);
const loadable = ref(true);
const showUpdateTime = ref(false);
const showCompleteIcon = ref(true);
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
</style>
