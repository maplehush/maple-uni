<template>
  <m-config-provider :theme="theme.state.mode" :theme-vars="theme.themeVars.value">
    <m-paging-list
      v-bind="stateProps"
      mode="viewport"
      :back-top="true"
      :back-top-threshold="120"
      @refresh="paging.refresh"
      @load="paging.loadMore"
      @retry="retryScene"
      @empty-action="retryScene"
    >
      <template #header>
        <m-navbar title="七态演练" variant="solid" :left-arrow="true" :fixed="false" :placeholder="false" />
        <view class="scene-controls"
          ><view class="scene-actions"
            ><m-button
              v-for="state in states"
              :key="state.value"
              size="small"
              color="primary"
              :variant="selected === state.value ? 'solid' : 'light'"
              @click="selectState(state.value)"
              >{{ state.label }}</m-button
            ></view
          ><text class="scene-tip">{{ stateHint }}</text></view
        >
      </template>
      <view v-for="item in paging.list.value" :key="item.id" class="scene-row"
        ><view class="scene-row__copy"
          ><text class="scene-row__title">{{ item.title }}</text
          ><text class="scene-tip">每页 8 条，异常时可点击重新加载</text></view
        ><m-tag theme="primary" size="small">{{ item.tag }}</m-tag></view
      >
      <template #footer
        ><view class="scene-footer"
          ><text class="scene-tip">已加载 {{ paging.totalCount.value }} 条 · {{ paging.loadStatus.value }}</text></view
        ></template
      >
    </m-paging-list>
  </m-config-provider>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { usePagingList } from 'maple-uni';
import { useDemoTheme } from '../../../stores/theme';
import { makeSceneItems, type SceneItem } from './shared';
type SceneState = 'normal' | 'skeleton' | 'empty' | 'first-error' | 'more-error' | 'nomore' | 'reload';
const theme = useDemoTheme();
const selected = ref<SceneState>('normal');
let failNextPage = true;
let sceneVersion = 0;
const states: Array<{ label: string; value: SceneState }> = [
  { label: '正常分页', value: 'normal' },
  { label: '首屏骨架', value: 'skeleton' },
  { label: '空列表', value: 'empty' },
  { label: '首屏错误', value: 'first-error' },
  { label: '触底错误', value: 'more-error' },
  { label: '没有更多', value: 'nomore' },
  { label: '重载旧内容', value: 'reload' },
];
const stateHint = computed(() =>
  selected.value === 'skeleton'
    ? '保持骨架占位，点击其他状态继续演练。'
    : selected.value === 'reload'
      ? '保留旧内容，轻度半透明过渡后替换列表。'
      : '点击快捷按钮，演练列表加载与异常状态。'
);
const paging = usePagingList<SceneItem>({
  pageSize: 8,
  immediate: true,
  fetcher: async ({ page, pageSize }) => {
    const state = selected.value;
    await new Promise((resolve) => setTimeout(resolve, state === 'reload' ? 1200 : 450));
    if (state === 'first-error') throw new Error('模拟首屏错误');
    if (state === 'empty') return { items: [], hasMore: false };
    if (state === 'more-error' && page > 1 && failNextPage) {
      failNextPage = false;
      throw new Error('模拟触底错误');
    }
    return {
      items: makeSceneItems(page, pageSize),
      hasMore: state !== 'nomore' && page < 3,
      bannerText: `已刷新 ${pageSize} 条最新内容`,
    };
  },
});
const stateProps = computed(() => ({
  ...paging.pagingProps.value,
  skeleton: selected.value === 'skeleton' || paging.skeleton.value,
}));
async function selectState(state: SceneState) {
  const version = ++sceneVersion;
  selected.value = state;
  failNextPage = true;
  if (state === 'reload') {
    if (!paging.list.value.length) await paging.init();
    if (version === sceneVersion) await paging.reload();
    return;
  }
  paging.reset();
  if (state === 'skeleton') return;
  await paging.init();
  if (state === 'more-error' && version === sceneVersion) await paging.loadMore();
}
function retryScene() {
  if (selected.value === 'first-error') selected.value = 'normal';
  failNextPage = false;
  void paging.retry();
}
</script>

<style lang="scss" scoped>
@use './shared';
</style>
