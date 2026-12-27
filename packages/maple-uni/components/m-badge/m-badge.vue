<template>
  <view :class="['m-badge', customClass]" :style="mergedStyle">
    <slot />
    <view
      v-if="visible"
      :class="['m-badge__content', { 'm-badge__content--dot': dot, 'm-badge__content--fixed': !!$slots.default }]"
      :style="badgeStyle"
    >
      <text v-if="!dot">{{ displayText }}</text>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MBadge',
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

export interface MBadgeProps {
  count?: number | string;
  maxCount?: number;
  dot?: boolean;
  showZero?: boolean;
  color?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MBadgeProps>(), {
  count: '',
  maxCount: 99,
  dot: false,
  showZero: false,
  color: '',
  customClass: '',
  customStyle: '',
});

const visible = computed(() => {
  if (props.dot) return true;
  if (props.count === '' || props.count === undefined || props.count === null) return false;
  if (typeof props.count === 'number' && props.count === 0) return props.showZero;
  return true;
});

const displayText = computed(() => {
  if (typeof props.count === 'number' && props.count > props.maxCount) {
    return `${props.maxCount}+`;
  }
  return String(props.count);
});

const mergedStyle = computed(() => styleToString(props.customStyle));
const badgeStyle = computed(() => (props.color ? `background-color: ${props.color};` : ''));
</script>

<style lang="scss">
.m-badge {
  position: relative;
  display: inline-flex;
  vertical-align: middle;

  &__content {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 34rpx;
    height: 34rpx;
    padding: 0 10rpx;
    box-sizing: border-box;
    border-radius: var(--m-radius-round);
    background-color: var(--m-danger-color);
    color: #fff;
    font-size: 20rpx;
    font-weight: 600;
    line-height: 1;
    border: 2rpx solid var(--m-bg-color-container);

    &--dot {
      min-width: 16rpx;
      width: 16rpx;
      height: 16rpx;
      padding: 0;
    }

    &--fixed {
      position: absolute;
      top: 0;
      right: 0;
      transform: translate(45%, -45%);
      z-index: 2;
    }
  }
}
</style>
