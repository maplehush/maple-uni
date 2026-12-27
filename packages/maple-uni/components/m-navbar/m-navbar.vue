<template>
  <view class="m-navbar-wrap">
    <view v-if="fixed && placeholder" :style="{ height: `${placeholderHeight}px` }" />

    <view
      :class="[
        'm-navbar',
        `m-navbar--${variant}`,
        {
          'm-navbar--fixed': fixed,
          'm-navbar--bordered': bordered && variant !== 'overlay',
        },
        customClass,
      ]"
      :style="navbarStyle"
    >
      <view
        class="m-navbar__bar"
        :style="{ height: `${metrics.navBarHeight}px`, paddingRight: `${rightGap}px` }"
        @click="onBarTap"
      >
        <!-- 左侧操作区（阻止冒泡，防连点误触回顶） -->
        <view class="m-navbar__left" @click.stop>
          <view
            v-if="leftCapsule"
            :class="[
              'm-navbar__capsule',
              { 'm-navbar__capsule--overlay': variant === 'overlay' || Boolean(titleColor) },
            ]"
            :style="{ height: `${metrics.capsuleHeight}px` }"
          >
            <view class="m-navbar__capsule-btn" hover-class="m-navbar__btn--hover" @click="onBack">
              <m-icon name="chevron-left" size="34rpx" color="currentColor" />
            </view>
            <view v-if="showHomeBtn" class="m-navbar__capsule-divider" />
            <view v-if="showHomeBtn" class="m-navbar__capsule-btn" hover-class="m-navbar__btn--hover" @click="onHome">
              <m-icon name="house" size="32rpx" color="currentColor" />
            </view>
          </view>

          <view
            v-else-if="leftArrow || leftText"
            class="m-navbar__back"
            hover-class="m-navbar__btn--hover"
            @click="onBack"
          >
            <m-icon v-if="leftArrow" name="chevron-left" size="40rpx" color="currentColor" />
            <text v-if="leftText" class="m-navbar__left-text">{{ leftText }}</text>
          </view>

          <slot name="left" />
        </view>

        <!-- 标题区 / 自定义中间槽 -->
        <view :class="['m-navbar__title', title ? `m-navbar__title--${titleAlign}` : 'm-navbar__title--slot']">
          <template v-if="title">
            <text class="m-navbar__title-text" :style="titleStyle">{{ title }}</text>
            <text v-if="subtitle" class="m-navbar__subtitle">{{ subtitle }}</text>
          </template>
          <slot v-else name="title" />
        </view>

        <!-- 右侧自定义区 -->
        <view class="m-navbar__right" @click.stop>
          <slot name="right" />
        </view>
      </view>

      <slot name="bottom" />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MNavbar',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { getNavMetrics } from '../../common/platform/system';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import type { MNavbarProps } from './types';

const props = withDefaults(defineProps<MNavbarProps>(), {
  title: '',
  subtitle: '',
  variant: 'glass',
  leftArrow: false,
  leftText: '',
  leftCapsule: false,
  showHome: true,
  homeUrl: '/pages/index/index',
  titleAlign: 'center',
  fixed: true,
  placeholder: true,
  bordered: true,
  safeAreaInsetTop: true,
  background: '',
  titleColor: '',
  backTopTrigger: 'double',
  autoBackTop: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  back: [];
  home: [];
  'back-top': [];
}>();

const metrics = getNavMetrics();
const showHomeBtn = computed(() => props.leftCapsule && props.showHome);

const topPadding = computed(() => (props.safeAreaInsetTop ? metrics.statusBarHeight : 0));
const placeholderHeight = computed(() => topPadding.value + metrics.navBarHeight);
const rightGap = computed(() => (props.safeAreaInsetTop ? metrics.capsuleRightGap : 12));

const navbarStyle = computed(() => {
  const parts = [`padding-top: ${topPadding.value}px;`];
  if (props.background) parts.push(`background: ${props.background};`);
  if (props.titleColor) parts.push(`color: ${props.titleColor};`);
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});

const titleStyle = computed(() => (props.titleColor ? `color: ${props.titleColor};` : ''));

let lastTapAt = 0;

function triggerBackTop() {
  emit('back-top');
  if (props.autoBackTop) {
    uni.pageScrollTo({ scrollTop: 0, duration: 300 });
  }
}

function onBarTap() {
  if (props.backTopTrigger === 'none') return;
  if (props.backTopTrigger === 'single') {
    triggerBackTop();
    return;
  }
  const now = Date.now();
  if (now - lastTapAt <= 300) {
    lastTapAt = 0;
    triggerBackTop();
  } else {
    lastTapAt = now;
  }
}

function onBack() {
  emit('back');
  const pages = getCurrentPages();
  if (pages.length > 1) {
    uni.navigateBack();
  }
}

function onHome() {
  emit('home');
  uni.switchTab({
    url: props.homeUrl,
    fail: () => {
      uni.reLaunch({ url: props.homeUrl });
    },
  });
}
</script>

<style lang="scss">
@use '../../styles/mixins' as *;

.m-navbar {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  z-index: var(--m-z-navbar, 100);
  color: var(--m-text-color-primary);

  &--glass {
    background-color: rgb(255 255 255 / 82%);
    backdrop-filter: blur(18px);
  }

  &--solid {
    background-color: var(--m-bg-color-container);
  }

  &--overlay {
    background: linear-gradient(180deg, rgb(0 0 0 / 56%) 0%, transparent 100%);
    color: #fff;
  }

  &--bordered {
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &--fixed {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
  }

  &__bar {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16rpx;
    padding-left: 24rpx;
    box-sizing: border-box;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: 12rpx;
    flex-shrink: 0;
    z-index: 2;
  }

  &__back {
    min-width: 64rpx;
    height: 64rpx;
    margin-left: -12rpx;
    padding: 0 8rpx;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4rpx;
    border-radius: var(--m-radius-round);
  }

  &__left-text {
    font-size: 28rpx;
    font-weight: 500;
  }

  &__capsule {
    display: inline-flex;
    align-items: center;
    padding: 0 8rpx;
    border-radius: var(--m-radius-round);
    background-color: rgb(255 255 255 / 72%);
    border: 1rpx solid var(--m-border-level-1-color);
    box-sizing: border-box;

    &--overlay {
      background-color: rgb(0 0 0 / 24%);
      border-color: rgb(255 255 255 / 28%);
    }
  }

  &__capsule-btn {
    width: 60rpx;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__capsule-divider {
    width: 1rpx;
    height: 28rpx;
    background-color: currentcolor;
    opacity: 0.28;
  }

  &__btn--hover {
    opacity: 0.6;
  }

  &__title {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;

    &--center {
      position: absolute;
      left: 180rpx;
      right: 180rpx;
      align-items: center;
      text-align: center;
      pointer-events: none;
    }

    &--left {
      align-items: flex-start;
    }

    &--slot {
      flex-direction: row;
      align-items: center;
    }
  }

  &__title-text {
    @include m-ellipsis(1);

    max-width: 100%;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1.25;
  }

  &__subtitle {
    @include m-ellipsis(1);

    max-width: 100%;
    margin-top: 2rpx;
    font-size: 20rpx;
    opacity: 0.72;
    line-height: 1.2;
  }

  &__right {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 12rpx;
    flex-shrink: 0;
    z-index: 2;
  }
}

.m-theme-dark .m-navbar--glass {
  background-color: rgb(24 26 32 / 82%);
}

.m-theme-dark .m-navbar__capsule {
  background-color: rgb(34 37 46 / 80%);
}
</style>
