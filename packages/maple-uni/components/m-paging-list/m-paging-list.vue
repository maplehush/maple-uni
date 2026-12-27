<template>
  <view :class="['m-paging-list', `m-paging-list--${mode}`, customClass]" :style="rootStyle">
    <view v-if="mode !== 'page' && $slots.header" class="m-paging-list__header">
      <slot name="header" />
    </view>

    <view class="m-paging-list__main">
      <!-- 刷新结果轻提示横幅（自动避让悬浮刷新胶囊） -->
      <view
        v-if="bannerVisible"
        :class="['m-paging-list__banner', { 'm-paging-list__banner--active': bannerActive }]"
        :style="bannerStyle"
      >
        <text class="m-paging-list__banner-text">{{ refreshBanner }}</text>
      </view>

      <!-- 透底导航悬浮刷新胶囊（非 page 且 headerOffset > 0 时启用） -->
      <view
        v-if="mode !== 'page' && headerOffsetPx > 0 && capsuleVisible"
        class="m-paging-list__capsule"
        :style="{ top: `${headerOffsetPx + 10}px` }"
      >
        <view :class="['m-refresher__stage', `m-refresher__stage--${refresherVariant}`, `is-${refresherStatus}`]">
          <view class="m-refresher__arrow" />
          <view class="m-refresher__arc" />
          <view class="m-refresher__dots">
            <view class="m-refresher__dot" />
            <view class="m-refresher__dot" />
            <view class="m-refresher__dot" />
          </view>
          <view v-if="showCompleteIcon" class="m-refresher__check" />
        </view>
        <text class="m-paging-list__capsule-text">{{ statusText }}</text>
      </view>

      <!-- 模式 A：整页原生滚动 -->
      <view v-if="mode === 'page'" class="m-paging-list__page-body">
        <template v-if="skeleton">
          <view class="m-paging-list__skeleton">
            <slot name="skeleton">
              <m-skeleton :loading="true" preset="avatar-text" :row="3" />
              <m-skeleton :loading="true" preset="avatar-text" :row="2" />
            </slot>
          </view>
        </template>

        <m-empty
          v-else-if="error"
          :preset="emptyPreset === 'default' ? 'network' : emptyPreset"
          :description="errorDescription"
        >
          <slot name="error-action">
            <m-button size="small" color="primary" @click="onEmptyAction">重新加载</m-button>
          </slot>
        </m-empty>

        <m-empty v-else-if="empty" :preset="emptyPreset" :description="emptyDescription">
          <slot name="empty-action" />
        </m-empty>

        <view v-else :class="['m-paging-list__content', { 'm-paging-list__content--reloading': reloading }]">
          <slot />
          <m-load-more
            v-if="showLoadMore"
            :status="loadStatus"
            :idle-text="idleText"
            :loading-text="loadingText"
            :nomore-text="noMoreText"
            :error-text="errorText"
            @load="onLoadTap"
            @retry="onRetry"
          />
        </view>

        <m-back-top
          v-if="backTop"
          :scroll-top="currentScrollTop"
          :visibility-height="backTopThreshold"
          :fixed="true"
          :auto-back-top="false"
          @click="scrollToTop(true)"
        />
      </view>

      <!-- 模式 B / C：viewport / embedded 内部 scroll-view -->
      <view v-else class="m-paging-list__scroll-wrap">
        <scroll-view
          class="m-paging-list__scroll"
          :scroll-y="true"
          :scroll-top="innerScrollTop"
          :scroll-with-animation="scrollAnimated"
          :enable-back-to-top="enableBackToTop"
          :lower-threshold="lowerThreshold"
          :show-scrollbar="showScrollbar"
          :refresher-enabled="refreshable"
          :refresher-threshold="resolvedThreshold"
          :refresher-triggered="innerTriggered"
          :refresher-default-style="'none'"
          :refresher-background="refresherBackground"
          @scroll="onScroll"
          @refresherpulling="onRefresherPulling"
          @refresherrefresh="onRefresherRefresh"
          @refresherrestore="onRefresherRestore"
          @refresherabort="onRefresherAbort"
          @scrolltolower="onScrollToLower"
        >
          <!-- eslint-disable vue/no-deprecated-slot-attribute -- scroll-view 使用小程序原生槽位，避免 template 编译产生无宽度包装 -->
          <view
            v-if="refreshable"
            slot="refresher"
            class="m-paging-list__refresher"
            :style="{ height: `${resolvedThreshold}px` }"
          >
            <view v-if="headerOffsetPx === 0" class="m-refresher__inner">
              <view :class="['m-refresher__stage', `m-refresher__stage--${refresherVariant}`, `is-${refresherStatus}`]">
                <view class="m-refresher__arrow" />
                <view class="m-refresher__arc" />
                <view class="m-refresher__dots">
                  <view class="m-refresher__dot" />
                  <view class="m-refresher__dot" />
                  <view class="m-refresher__dot" />
                </view>
                <view v-if="showCompleteIcon" class="m-refresher__check" />
              </view>

              <view class="m-refresher__copy">
                <text class="m-refresher__text">{{ statusText }}</text>
                <text
                  v-if="refresherVariant === 'detailed' && showUpdateTime && lastUpdateText"
                  class="m-refresher__time"
                >
                  {{ lastUpdateText }}
                </text>
              </view>
            </view>
          </view>
          <!-- eslint-enable vue/no-deprecated-slot-attribute -->
          <view class="m-paging-list__body" :style="bodyStyle">
            <view v-if="skeleton" class="m-paging-list__skeleton">
              <slot name="skeleton">
                <m-skeleton :loading="true" preset="avatar-text" :row="3" />
                <m-skeleton :loading="true" preset="avatar-text" :row="2" />
              </slot>
            </view>

            <m-empty
              v-else-if="error"
              :preset="emptyPreset === 'default' ? 'network' : emptyPreset"
              :description="errorDescription"
            >
              <slot name="error-action">
                <m-button size="small" color="primary" @click="onEmptyAction">重新加载</m-button>
              </slot>
            </m-empty>

            <m-empty v-else-if="empty" :preset="emptyPreset" :description="emptyDescription">
              <slot name="empty-action" />
            </m-empty>

            <view v-else :class="['m-paging-list__content', { 'm-paging-list__content--reloading': reloading }]">
              <slot />
              <m-load-more
                v-if="showLoadMore"
                :status="loadStatus"
                :idle-text="idleText"
                :loading-text="loadingText"
                :nomore-text="noMoreText"
                :error-text="errorText"
                @load="onLoadTap"
                @retry="onRetry"
              />
            </view>
          </view>
        </scroll-view>

        <m-back-top
          v-if="backTop"
          :scroll-top="currentScrollTop"
          :visibility-height="backTopThreshold"
          :fixed="false"
          :auto-back-top="false"
          right="28rpx"
          bottom="28rpx"
          @click="scrollToTop(true)"
        />
      </view>
    </view>

    <view v-if="mode !== 'page' && $slots.footer" class="m-paging-list__footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MPagingList',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';
import MBackTop from '../m-back-top/m-back-top.vue';
import MButton from '../m-button/m-button.vue';
import MEmpty from '../m-empty/m-empty.vue';
import MLoadMore from '../m-load-more/m-load-more.vue';
import MSkeleton from '../m-skeleton/m-skeleton.vue';
import type { MPagingListProps, MPagingListRefresherStatus } from './types';

function formatUpdateTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `上次更新 ${hh}:${mm}`;
}

function parseOffsetToPx(offset: number | string): number {
  if (typeof offset === 'number') return Math.max(0, offset);
  const trimmed = offset.trim();
  if (!trimmed) return 0;
  const num = Number.parseFloat(trimmed);
  if (Number.isNaN(num) || num <= 0) return 0;
  if (trimmed.endsWith('rpx')) {
    return typeof uni.upx2px === 'function' ? uni.upx2px(num) : num / 2;
  }
  return num;
}

const props = withDefaults(defineProps<MPagingListProps>(), {
  mode: 'viewport',
  height: '',
  headerOffset: 0,
  enableBackToTop: true,
  lowerThreshold: 80,
  showScrollbar: false,
  backTop: false,
  backTopThreshold: 260,
  refreshable: true,
  refreshing: false,
  refresherThreshold: 64,
  refresherVariant: 'detailed',
  refresherBackground: 'transparent',
  refresherCompleteDelay: 450,
  showCompleteIcon: true,
  showUpdateTime: false,
  pullingText: '下拉刷新',
  readyText: '松开立即刷新',
  refreshingText: '正在刷新...',
  completeText: '刷新成功',
  refreshBanner: '',
  haptics: true,
  loadable: true,
  autoLoad: true,
  loadStatus: 'idle',
  idleText: '上拉或点击加载更多',
  loadingText: '正在加载更多...',
  noMoreText: '没有更多内容了',
  errorText: '加载失败，',
  count: 0,
  minCountToShowNoMore: 0,
  error: false,
  skeleton: false,
  empty: false,
  reloading: false,
  emptyPreset: 'default',
  emptyDescription: '暂无相关数据',
  errorDescription: '加载失败，请检查网络',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  refresh: [payload: { source: 'pull' }];
  load: [payload: { source: 'scroll' | 'tap' }];
  retry: [payload: { source: 'load-more' }];
  'empty-action': [];
  scroll: [payload: { scrollTop: number; scrollHeight?: number }];
}>();

const resolvedThreshold = computed(() => Math.max(1, props.refresherThreshold));
const headerOffsetPx = computed(() => parseOffsetToPx(props.headerOffset));

const innerTriggered = ref(false);
const refresherStatus = ref<MPagingListRefresherStatus>('pulling');
const statusText = ref(props.pullingText);
const lastUpdateText = ref(formatUpdateTime(new Date()));
const capsuleVisible = ref(false);

const currentScrollTop = ref(0);
const innerScrollTop = ref(0);
const scrollAnimated = ref(true);

const bannerVisible = ref(false);
const bannerActive = ref(false);

let isRefreshing = false;
let refreshStartAt = 0;
let pullPhase: 'pulling' | 'ready' = 'pulling';
let refreshVersion = 0;
let bannerVersion = 0;
let completeTimer: ReturnType<typeof setTimeout> | null = null;
let bannerTimer: ReturnType<typeof setTimeout> | null = null;
let bannerHideTimer: ReturnType<typeof setTimeout> | null = null;
let unmounted = false;

const showLoadMore = computed(() => {
  if (!props.loadable) return false;
  if (props.loadStatus === 'nomore' && props.minCountToShowNoMore > 0) {
    if (props.count < props.minCountToShowNoMore) {
      return false;
    }
  }
  return true;
});

const rootStyle = computed(() => {
  const parts: string[] = [];
  if (props.mode === 'embedded' && props.height) {
    parts.push(`height: ${addUnit(props.height)};`);
  }
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});

const bodyStyle = computed(() => (headerOffsetPx.value > 0 ? `padding-top: ${headerOffsetPx.value}px;` : ''));

const bannerStyle = computed(() => {
  const offset = headerOffsetPx.value;
  const top = offset > 0 ? (capsuleVisible.value ? offset + 78 : offset + 8) : 16;
  return `top: ${top}px;`;
});

function clearCompleteTimer() {
  if (completeTimer) {
    clearTimeout(completeTimer);
    completeTimer = null;
  }
}

function clearBannerTimers() {
  if (bannerTimer) clearTimeout(bannerTimer);
  if (bannerHideTimer) clearTimeout(bannerHideTimer);
  bannerTimer = null;
  bannerHideTimer = null;
}

function syncRefreshing(val: boolean) {
  if (unmounted) return;
  clearCompleteTimer();
  const ver = ++refreshVersion;

  if (val) {
    isRefreshing = true;
    refreshStartAt = Date.now();
    innerTriggered.value = true;
    refresherStatus.value = 'loading';
    statusText.value = props.refreshingText;
    capsuleVisible.value = true;
    return;
  }

  if (!isRefreshing && !innerTriggered.value) return;

  const elapsed = Date.now() - refreshStartAt;
  const minRemain = Math.max(0, 240 - elapsed);
  const delay = Math.max(0, props.refresherCompleteDelay);

  const finish = () => {
    if (unmounted || ver !== refreshVersion) return;
    lastUpdateText.value = formatUpdateTime(new Date());
    if (delay > 0) {
      refresherStatus.value = 'complete';
      statusText.value = props.completeText;
      completeTimer = setTimeout(() => {
        if (unmounted || ver !== refreshVersion) return;
        isRefreshing = false;
        innerTriggered.value = false;
        capsuleVisible.value = false;
      }, delay);
    } else {
      isRefreshing = false;
      innerTriggered.value = false;
      capsuleVisible.value = false;
    }
  };

  if (minRemain > 0) {
    completeTimer = setTimeout(finish, minRemain);
  } else {
    finish();
  }
}

watch(() => props.refreshing, syncRefreshing);

watch(
  () => props.refreshBanner,
  (msg) => {
    clearBannerTimers();
    const ver = ++bannerVersion;
    if (!msg) {
      bannerActive.value = false;
      bannerVisible.value = false;
      return;
    }
    bannerVisible.value = true;
    nextTick(() => {
      if (!unmounted && ver === bannerVersion) {
        bannerActive.value = true;
      }
    });
    bannerTimer = setTimeout(() => {
      if (unmounted || ver !== bannerVersion) return;
      bannerActive.value = false;
      bannerHideTimer = setTimeout(() => {
        if (unmounted || ver !== bannerVersion) return;
        bannerVisible.value = false;
      }, 260);
    }, 1500);
  },
  { immediate: true }
);

function onRefresherPulling(event: unknown) {
  if (isRefreshing || !props.refreshable) return;
  const dy = Number((event as { detail?: { dy?: number } })?.detail?.dy ?? 0);
  if (headerOffsetPx.value > 0) {
    capsuleVisible.value = dy > 8;
  }
  const nextPhase: 'pulling' | 'ready' = dy >= resolvedThreshold.value ? 'ready' : 'pulling';
  if (pullPhase !== nextPhase) {
    pullPhase = nextPhase;
    if (nextPhase === 'ready' && props.haptics) {
      try {
        uni.vibrateShort({ type: 'light' });
      } catch {
        // 模拟器忽略
      }
    }
    refresherStatus.value = nextPhase;
    statusText.value = nextPhase === 'ready' ? props.readyText : props.pullingText;
  }
}

function onRefresherRefresh() {
  if (isRefreshing || !props.refreshable) return;
  refreshVersion += 1;
  clearCompleteTimer();
  isRefreshing = true;
  refreshStartAt = Date.now();
  innerTriggered.value = true;
  refresherStatus.value = 'loading';
  statusText.value = props.refreshingText;
  capsuleVisible.value = true;
  const version = refreshVersion;
  emit('refresh', { source: 'pull' });
  nextTick(() => {
    if (!unmounted && version === refreshVersion && !props.refreshing) syncRefreshing(false);
  });
}

function resetPullState() {
  refreshVersion += 1;
  clearCompleteTimer();
  pullPhase = 'pulling';
  isRefreshing = false;
  innerTriggered.value = false;
  capsuleVisible.value = false;
  refresherStatus.value = 'pulling';
  statusText.value = props.pullingText;
}

function onRefresherRestore() {
  if (props.refreshing || innerTriggered.value) return;
  resetPullState();
}

function onRefresherAbort() {
  if (!props.refreshing) resetPullState();
}

function canLoadMore(): boolean {
  return (
    props.loadable &&
    !props.error &&
    !props.empty &&
    !props.skeleton &&
    !props.reloading &&
    !props.refreshing &&
    !innerTriggered.value
  );
}

function onScrollToLower() {
  if (!canLoadMore() || !props.autoLoad || props.loadStatus !== 'idle') return;
  emit('load', { source: 'scroll' });
}

function onLoadTap() {
  if (canLoadMore() && props.loadStatus === 'idle') {
    emit('load', { source: 'tap' });
  }
}

function onRetry() {
  if (!canLoadMore() || props.loadStatus !== 'error') return;
  emit('retry', { source: 'load-more' });
}

function onEmptyAction() {
  emit('empty-action');
}

function onScroll(event: unknown) {
  const detail = (event as { detail?: { scrollTop?: number; scrollHeight?: number } })?.detail;
  const top = detail?.scrollTop ?? 0;
  currentScrollTop.value = top;
  emit('scroll', { scrollTop: top, scrollHeight: detail?.scrollHeight ?? 0 });
}

function scrollToTop(animated = true) {
  if (props.mode === 'page') {
    uni.pageScrollTo({ scrollTop: 0, duration: animated ? 280 : 0 });
    return;
  }
  scrollAnimated.value = animated;
  const cur = currentScrollTop.value;
  innerScrollTop.value = cur > 0 ? cur : 0.01;
  nextTick(() => {
    innerScrollTop.value = 0;
  });
}

onMounted(() => {
  if (props.refreshing) {
    syncRefreshing(true);
  }
});

onBeforeUnmount(() => {
  unmounted = true;
  refreshVersion += 1;
  bannerVersion += 1;
  clearCompleteTimer();
  clearBannerTimers();
});

defineExpose({
  scrollToTop,
  onRefresherRefresh,
  onScrollToLower,
  onScroll,
});
</script>

<style lang="scss">
@keyframes m-refresher-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes m-refresher-dots {
  0%,
  80%,
  100% {
    opacity: 0.3;
    transform: scale(0.75);
  }

  40% {
    opacity: 1;
    transform: scale(1.08);
  }
}

.m-paging-list {
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: var(--m-bg-color-page);
  box-sizing: border-box;

  &--viewport {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  &--embedded {
    position: relative;
    overflow: hidden;
  }

  &--page {
    min-height: 100vh;
  }

  &__header,
  &__footer {
    flex-shrink: 0;
  }

  &__main {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }

  &--page &__main {
    flex: none;
    overflow: visible;
  }

  &__scroll-wrap {
    position: relative;
    width: 100%;
    height: 100%;
  }

  &__scroll {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__refresher {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__capsule {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    z-index: 9;
    padding: 12rpx 28rpx;
    border-radius: 999rpx;
    background-color: rgb(255 255 255 / 88%);
    backdrop-filter: blur(16px);
    border: 1rpx solid var(--m-border-level-1-color);
    box-shadow: 0 10rpx 28rpx rgb(0 0 0 / 12%);
    display: inline-flex;
    align-items: center;
    gap: 14rpx;
    pointer-events: none;
  }

  &__capsule-text {
    font-size: 24rpx;
    font-weight: 600;
    color: var(--m-text-color-primary);
    white-space: nowrap;
  }

  &__banner {
    position: absolute;
    left: 50%;
    transform: translate(-50%, -16rpx);
    z-index: 10;
    padding: 10rpx 28rpx;
    border-radius: 999rpx;
    background-color: var(--m-primary-color);
    color: #fff;
    box-shadow: 0 8rpx 24rpx rgb(var(--m-primary-rgb) / 30%);
    opacity: 0;
    transition:
      opacity 0.24s ease,
      transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;

    &--active {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  }

  &__banner-text {
    font-size: 24rpx;
    font-weight: 600;
    white-space: nowrap;
  }

  &__skeleton {
    padding: 28rpx;
    display: flex;
    flex-direction: column;
    gap: 32rpx;
  }

  &__content {
    transition: opacity 0.2s ease;

    &--reloading {
      opacity: 0.52;
      pointer-events: none;
    }
  }
}

.m-refresher {
  &__inner {
    display: flex;
    width: 100%;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    gap: 16rpx;
    margin: 0 auto;
    padding: 0 24rpx;
  }

  &__stage {
    position: relative;
    width: 36rpx;
    height: 36rpx;
    flex-shrink: 0;
  }

  &__arrow,
  &__arc,
  &__dots,
  &__check {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition:
      opacity 0.18s ease,
      transform 0.22s ease;
  }

  /* 箭头：纯 CSS 竖柄 + V 字头 */
  &__arrow::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 6rpx;
    width: 3rpx;
    height: 22rpx;
    transform: translateX(-50%);
    background-color: var(--m-text-color-secondary);
    border-radius: 999rpx;
  }

  &__arrow::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 6rpx;
    width: 12rpx;
    height: 12rpx;
    border-right: 3rpx solid var(--m-text-color-secondary);
    border-bottom: 3rpx solid var(--m-text-color-secondary);
    transform: translateX(-50%) rotate(45deg);
  }

  /* 圆弧加载环 */
  &__arc {
    left: 2rpx;
    top: 2rpx;
    width: 32rpx;
    height: 32rpx;
    border-radius: 50%;
    border: 3rpx solid rgb(var(--m-primary-rgb) / 20%);
    border-top-color: var(--m-primary-color);
    box-sizing: border-box;
  }

  /* 三点脉冲 */
  &__dots {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
  }

  &__dot {
    width: 10rpx;
    height: 10rpx;
    border-radius: 50%;
    background-color: var(--m-primary-color);
  }

  /* 完成主色对勾 */
  &__check {
    left: 1rpx;
    top: 1rpx;
    width: 34rpx;
    height: 34rpx;
    border-radius: 50%;
    border: 3rpx solid var(--m-primary-color);
    box-sizing: border-box;
  }

  &__check::after {
    content: '';
    position: absolute;
    left: 9rpx;
    top: 5rpx;
    width: 8rpx;
    height: 15rpx;
    border-right: 3rpx solid var(--m-primary-color);
    border-bottom: 3rpx solid var(--m-primary-color);
    transform: rotate(42deg);
  }

  &__stage--detailed.is-pulling &__arrow,
  &__stage--detailed.is-ready &__arrow {
    opacity: 1;
  }

  &__stage--detailed.is-ready &__arrow {
    transform: rotate(180deg);
  }

  &__stage--detailed.is-loading &__arc,
  &__stage--arc.is-pulling &__arc,
  &__stage--arc.is-ready &__arc,
  &__stage--arc.is-loading &__arc {
    opacity: 1;
    animation: m-refresher-spin 0.8s linear infinite;
  }

  &__stage--dots.is-pulling &__dots,
  &__stage--dots.is-ready &__dots,
  &__stage--dots.is-loading &__dots {
    opacity: 1;
  }

  &__stage--dots.is-loading &__dot {
    animation: m-refresher-dots 1.1s ease-in-out infinite;
  }

  &__stage--dots.is-loading &__dot:nth-child(2) {
    animation-delay: 0.16s;
  }

  &__stage--dots.is-loading &__dot:nth-child(3) {
    animation-delay: 0.32s;
  }

  &__stage.is-complete &__check {
    opacity: 1;
    transform: scale(1.04);
  }

  &__copy {
    display: flex;
    flex-direction: column;
    gap: 4rpx;
  }

  &__text {
    font-size: 26rpx;
    font-weight: 500;
    line-height: 1.3;
    color: var(--m-text-color-primary);
  }

  &__time {
    font-size: 22rpx;
    line-height: 1.25;
    color: var(--m-text-color-secondary);
  }
}

.m-theme-dark .m-paging-list__capsule {
  background-color: rgb(26 28 36 / 88%);
}

:host {
  display: block;
  width: 100%;
  min-height: 0;
}
</style>
