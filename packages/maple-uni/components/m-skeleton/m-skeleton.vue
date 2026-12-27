<template>
  <view
    v-if="loading"
    :class="['m-skeleton', `m-skeleton--${animation}`, `m-skeleton--${resolvedPreset}`, customClass]"
    :style="mergedStyle"
  >
    <!-- 预设 1：封面卡片 -->
    <template v-if="resolvedPreset === 'card'">
      <view class="m-skeleton__block m-skeleton__cover" />
      <view class="m-skeleton__block m-skeleton__title" />
      <view class="m-skeleton__block m-skeleton__row" />
      <view class="m-skeleton__block m-skeleton__row m-skeleton__row--last" />
    </template>

    <!-- 预设 2：双列网格 -->
    <view v-else-if="resolvedPreset === 'grid'" class="m-skeleton__grid">
      <view v-for="i in 2" :key="i" class="m-skeleton__grid-item">
        <view class="m-skeleton__block m-skeleton__grid-img" />
        <view class="m-skeleton__block m-skeleton__row" />
        <view class="m-skeleton__block m-skeleton__row m-skeleton__row--last" />
      </view>
    </view>

    <!-- 预设 3 & 4：纯文本段落 / 头像图文 -->
    <view v-else class="m-skeleton__flex">
      <view v-if="resolvedPreset === 'avatar-text' || avatar" class="m-skeleton__block m-skeleton__avatar" />
      <view class="m-skeleton__content">
        <view v-if="title" class="m-skeleton__block m-skeleton__title" />
        <view
          v-for="idx in row"
          :key="idx"
          :class="['m-skeleton__block', 'm-skeleton__row', { 'm-skeleton__row--last': idx === row && row > 1 }]"
        />
      </view>
    </view>
  </view>

  <slot v-else />
</template>

<script lang="ts">
export default {
  name: 'MSkeleton',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { styleToString } from '../../common/utils/unit';

export type MSkeletonPreset = 'text' | 'avatar-text' | 'card' | 'grid';
export type MSkeletonAnimation = 'shimmer' | 'pulse' | 'none';

export interface MSkeletonProps {
  loading?: boolean;
  preset?: MSkeletonPreset;
  animation?: MSkeletonAnimation;
  avatar?: boolean;
  title?: boolean;
  row?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSkeletonProps>(), {
  loading: true,
  preset: 'text',
  animation: 'shimmer',
  avatar: false,
  title: true,
  row: 3,
  customClass: '',
  customStyle: '',
});

const resolvedPreset = computed<MSkeletonPreset>(() => {
  if (props.preset !== 'text') return props.preset;
  return props.avatar ? 'avatar-text' : 'text';
});

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
@keyframes m-skeleton-pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.42;
  }
}

@keyframes m-skeleton-shimmer {
  0% {
    background-position: 100% 0;
  }

  100% {
    background-position: -100% 0;
  }
}

.m-skeleton {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18rpx;

  &__block {
    border-radius: 10rpx;
    background-color: var(--m-bg-color-secondarycontainer);
  }

  &--pulse &__block {
    animation: m-skeleton-pulse 1.4s ease-in-out infinite;
  }

  &--shimmer &__block {
    background: linear-gradient(
      90deg,
      var(--m-bg-color-secondarycontainer) 25%,
      var(--m-bg-color-component) 50%,
      var(--m-bg-color-secondarycontainer) 75%
    );
    background-size: 200% 100%;
    animation: m-skeleton-shimmer 1.5s ease-in-out infinite;
  }

  &__flex {
    width: 100%;
    display: flex;
    align-items: flex-start;
    gap: 24rpx;
  }

  &__avatar {
    width: 96rpx;
    height: 96rpx;
    border-radius: 50%;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 18rpx;
  }

  &__cover {
    width: 100%;
    height: 260rpx;
    border-radius: 16rpx;
  }

  &__title {
    width: 44%;
    height: 30rpx;
  }

  &__row {
    width: 100%;
    height: 24rpx;

    &--last {
      width: 66%;
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20rpx;
  }

  &__grid-item {
    display: flex;
    flex-direction: column;
    gap: 14rpx;
  }

  &__grid-img {
    width: 100%;
    height: 180rpx;
    border-radius: 14rpx;
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
