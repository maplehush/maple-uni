<template>
  <DemoPage :title="group.title" :header-title="group.title" :header-desc="group.desc" :flush="true">
    <view class="comp-list">
      <view
        v-for="comp in group.items"
        :key="comp.id"
        class="comp-row"
        hover-class="comp-row--hover"
        :hover-stay-time="70"
        @click="openDemo(comp.id)"
      >
        <view class="comp-row__main">
          <view class="comp-row__head">
            <text class="comp-row__name">{{ comp.name }} {{ comp.title }}</text>
            <text class="comp-row__tag">{{ comp.tag }}</text>
          </view>
          <text class="comp-row__desc">{{ comp.desc }}</text>
        </view>
        <m-icon name="chevron-right" size="34rpx" color="var(--m-text-color-placeholder)" />
      </view>
    </view>
  </DemoPage>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app';
import { computed, ref } from 'vue';
import DemoPage from '../../components/DemoPage.vue';
import { findCategoryGroup } from '../../registry';

const categoryKey = ref('basic');
const group = computed(() => findCategoryGroup(categoryKey.value)!);

onLoad((query) => {
  if (query?.key) {
    categoryKey.value = String(query.key);
  }
});

function openDemo(id: string) {
  uni.navigateTo({
    url: `/pages-demo/${group.value.key}/index?id=${id}`,
  });
}
</script>

<style lang="scss" scoped>
.comp-list {
  width: 100%;
  background-color: var(--m-bg-color-container);
  border-top: 1rpx solid var(--m-border-level-1-color);
  border-bottom: 1rpx solid var(--m-border-level-1-color);
}

.comp-row {
  position: relative;
  padding: 30rpx 32rpx;
  display: flex;
  align-items: center;
  gap: 20rpx;

  &::after {
    content: '';
    position: absolute;
    left: 32rpx;
    right: 0;
    bottom: 0;
    height: 1rpx;
    background-color: var(--m-border-level-1-color);
  }

  &:last-child::after {
    display: none;
  }

  &--hover {
    background-color: var(--m-bg-color-secondarycontainer);
  }

  &__main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 10rpx;
  }

  &__head {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14rpx;
  }

  &__name {
    font-size: 30rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
    line-height: 1.3;
  }

  &__tag {
    padding: 4rpx 14rpx;
    border-radius: 8rpx;
    background-color: var(--m-primary-color-light);
    color: var(--m-primary-color);
    font-size: 22rpx;
    font-weight: 600;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    line-height: 1.25;
  }

  &__desc {
    font-size: 24rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.4;
  }
}
</style>
