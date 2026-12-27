<template>
  <view :class="['nav-frame', { 'nav-frame--dark': dark }]" :style="bg ? { background: bg } : undefined">
    <view class="nav-frame__status">
      <text class="nav-frame__time">09:41</text>
      <text class="nav-frame__signal">5G · 100%</text>
    </view>

    <view class="nav-frame__body">
      <slot />

      <!-- 模拟微信小程序右上角原生胶囊 -->
      <view class="nav-frame__capsule">
        <view class="nav-frame__dots">
          <view class="nav-frame__dot nav-frame__dot--sm" />
          <view class="nav-frame__dot" />
          <view class="nav-frame__dot nav-frame__dot--sm" />
        </view>
        <view class="nav-frame__cap-line" />
        <view class="nav-frame__cap-ring">
          <view class="nav-frame__cap-core" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    dark?: boolean;
    bg?: string;
  }>(),
  {
    dark: false,
    bg: '',
  }
);
</script>

<style lang="scss" scoped>
.nav-frame {
  margin: 0 -32rpx;
  border-top: 1rpx solid var(--m-border-level-1-color);
  border-bottom: 1rpx solid var(--m-border-level-1-color);
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  overflow: hidden;

  &__status {
    height: 44rpx;
    padding: 0 28rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 20rpx;
    font-weight: 600;
    opacity: 0.78;
  }

  &__body {
    position: relative;
  }

  &__capsule {
    position: absolute;
    right: 16rpx;
    top: 50%;
    transform: translateY(-50%);
    width: 174rpx;
    height: 64rpx;
    border-radius: 32rpx;
    border: 1rpx solid rgb(0 0 0 / 12%);
    background-color: rgb(255 255 255 / 72%);
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    box-sizing: border-box;
    pointer-events: none;
    z-index: 120;
  }

  &__dots {
    display: flex;
    align-items: center;
    gap: 6rpx;
  }

  &__dot {
    width: 10rpx;
    height: 10rpx;
    border-radius: 50%;
    background-color: #18181b;

    &--sm {
      width: 7rpx;
      height: 7rpx;
    }
  }

  &__cap-line {
    width: 1rpx;
    height: 32rpx;
    background-color: currentcolor;
    opacity: 0.22;
  }

  &__cap-ring {
    width: 30rpx;
    height: 30rpx;
    border-radius: 50%;
    border: 3rpx solid #18181b;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  &__cap-core {
    width: 10rpx;
    height: 10rpx;
    border-radius: 50%;
    background-color: #18181b;
  }

  &--dark {
    border-color: rgb(255 255 255 / 14%);
    color: #fff;

    .nav-frame__capsule {
      background-color: rgb(0 0 0 / 22%);
      border-color: rgb(255 255 255 / 26%);
    }

    .nav-frame__dot,
    .nav-frame__cap-core {
      background-color: #fff;
    }

    .nav-frame__cap-ring {
      border-color: #fff;
    }
  }
}
</style>
