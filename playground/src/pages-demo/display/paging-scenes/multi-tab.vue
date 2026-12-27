<template>
  <m-config-provider :theme="theme.state.mode" :theme-vars="theme.themeVars.value">
    <view class="multi-scene">
      <view class="multi-scene__header">
        <m-navbar title="多 Tab 独立滚动" variant="solid" :left-arrow="true" :fixed="false" :placeholder="false" />
        <m-tabs v-model="activeTab" :options="tabOptions" />
        <view class="multi-scene__tip"><text class="scene-tip">两组列表独立分页，切换后保留各自滚动位置</text></view>
      </view>
      <view class="multi-scene__panes">
        <view v-for="pane in panes" v-show="activeTab === pane.key" :key="pane.key" class="multi-scene__pane">
          <m-paging-list
            v-bind="pane.paging.pagingProps.value"
            mode="embedded"
            height="100%"
            :enable-back-to-top="activeTab === pane.key"
            :back-top="activeTab === pane.key"
            :back-top-threshold="120"
            @refresh="pane.paging.refresh"
            @load="pane.paging.loadMore"
            @retry="pane.paging.retry"
            @empty-action="pane.paging.retry"
          >
            <view v-for="item in pane.paging.list.value" :key="item.id" class="scene-row"
              ><view class="scene-row__copy"
                ><text class="scene-row__title">{{ item.title }}</text
                ><text class="scene-tip">{{ pane.title }} · 独立滚动容器</text></view
              ><m-tag theme="primary" size="small">{{ item.tag }}</m-tag></view
            >
            <template #footer
              ><view class="scene-footer"
                ><text class="scene-tip">{{ pane.title }} · 已加载 {{ pane.paging.totalCount.value }} 条</text></view
              ></template
            >
          </m-paging-list>
        </view>
      </view>
    </view>
  </m-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { usePagingList, type MTabValue, type MTabOption } from 'maple-uni';
import { useDemoTheme } from '../../../stores/theme';
import { fetchScenePage, type SceneItem } from './shared';
const theme = useDemoTheme();
const activeTab = ref<MTabValue>(0);
const tabOptions: MTabOption[] = [
  { label: '推荐', value: 0 },
  { label: '收藏', value: 1 },
];
const panes = ['推荐', '收藏'].map((title, key) => ({
  key,
  title,
  paging: usePagingList<SceneItem>({
    pageSize: 8,
    immediate: true,
    fetcher: (params) => fetchScenePage(params, title),
  }),
}));
</script>

<style lang="scss" scoped>
@use './shared';

.multi-scene {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  background-color: var(--m-bg-color-page);
}

.multi-scene__header {
  flex-shrink: 0;
}

.multi-scene__tip {
  padding: 16rpx 28rpx;
}

.multi-scene__panes {
  position: relative;
  flex: 1;
  min-height: 0;
}

.multi-scene__pane {
  position: absolute;
  inset: 0;
}
</style>
