<template>
  <m-config-provider :theme="theme.state.mode" :theme-vars="theme.themeVars.value">
    <m-navbar :title="navTitle" :left-arrow="!isHome" title-align="center" variant="solid" />

    <view
      :class="[
        'demo-page',
        {
          'demo-page--flush': flush,
          'demo-page--white': whiteCanvas,
          'demo-page--tabbar': hasTabbar,
        },
      ]"
    >
      <!-- 可选扁平大字页头（二级分类页 & 三级演示页） -->
      <view v-if="headerTitle" :class="['demo-header', { 'demo-header--padded': flush }]">
        <view class="demo-header__row">
          <text class="demo-header__title">{{ headerTitle }}</text>
          <text v-if="headerTag" class="demo-header__tag">{{ headerTag }}</text>
        </view>
        <text v-if="headerDesc" class="demo-header__desc">{{ headerDesc }}</text>
      </view>

      <slot />
    </view>
  </m-config-provider>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDemoTheme } from '../stores/theme';

const props = withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    headerTitle?: string;
    headerTag?: string;
    headerDesc?: string;
    isHome?: boolean;
    hasTabbar?: boolean;
    flush?: boolean;
    whiteCanvas?: boolean;
  }>(),
  {
    subtitle: '',
    headerTitle: '',
    headerTag: '',
    headerDesc: '',
    isHome: false,
    hasTabbar: false,
    flush: false,
    whiteCanvas: false,
  }
);

const theme = useDemoTheme();
const navTitle = computed(() => (props.subtitle ? `${props.title} ${props.subtitle}` : props.title));
</script>

<style lang="scss" scoped>
.demo-page {
  min-height: 100vh;
  padding: 28rpx 32rpx calc(96rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 36rpx;

  &--flush {
    padding-left: 0;
    padding-right: 0;
    padding-top: 0;
    gap: 0;
  }

  &--white {
    background-color: var(--m-bg-color-container);
  }

  &--tabbar {
    padding-bottom: calc(148rpx + env(safe-area-inset-bottom));
  }
}

.demo-header {
  display: flex;
  flex-direction: column;
  gap: 12rpx;

  &--padded {
    padding: 36rpx 32rpx 28rpx;
  }

  &__row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16rpx;
  }

  &__title {
    font-size: 44rpx;
    font-weight: 800;
    color: var(--m-text-color-primary);
    line-height: 1.25;
  }

  &__tag {
    padding: 6rpx 16rpx;
    border-radius: 10rpx;
    background-color: var(--m-primary-color-light);
    color: var(--m-primary-color);
    font-size: 24rpx;
    font-weight: 600;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    line-height: 1.2;
  }

  &__desc {
    font-size: 26rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.45;
  }
}
</style>
