<template>
  <view class="demo-block">
    <view v-if="title" class="demo-block__header">
      <view class="demo-block__left">
        <view class="demo-block__bar" />
        <text class="demo-block__title">{{ title }}</text>
      </view>
      <text v-if="index" class="demo-block__index">{{ index }}</text>
    </view>

    <view :class="['demo-block__body', { 'demo-block__body--card': card }]">
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    index?: string;
    card?: boolean;
  }>(),
  {
    title: '',
    index: '',
    card: false,
  }
);
</script>

<style lang="scss" scoped>
.demo-block {
  display: flex;
  flex-direction: column;
  gap: 20rpx;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16rpx;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: 14rpx;
  }

  &__bar {
    width: 6rpx;
    height: 28rpx;
    border-radius: 9999rpx;
    background-color: var(--m-primary-color);
    flex-shrink: 0;
  }

  &__title {
    font-size: 30rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
    line-height: 1.3;
  }

  &__index {
    font-size: 24rpx;
    font-weight: 600;
    color: var(--m-text-color-placeholder);
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 20rpx;

    &--card {
      padding: 28rpx;
      border-radius: var(--m-radius-large);
      background-color: var(--m-bg-color-container);
      border: 2rpx solid var(--m-border-level-1-color);
    }
  }
}
</style>
