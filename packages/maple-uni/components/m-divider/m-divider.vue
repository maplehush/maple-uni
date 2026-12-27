<template>
  <view
    v-if="direction === 'vertical'"
    :class="['m-divider', 'm-divider--vertical', { 'm-divider--dashed': dashed }, customClass]"
    :style="verticalStyle"
  />
  <view
    v-else
    :class="[
      'm-divider',
      'm-divider--horizontal',
      `m-divider--align-${align}`,
      { 'm-divider--dashed': dashed },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <view class="m-divider__line m-divider__line--left" :style="lineStyle" />
    <view v-if="content || $slots.default" class="m-divider__content">
      <text v-if="content">{{ content }}</text>
      <slot v-else />
    </view>
    <view v-if="content || $slots.default" class="m-divider__line m-divider__line--right" :style="lineStyle" />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MDivider',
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

export interface MDividerProps {
  direction?: 'horizontal' | 'vertical';
  content?: string;
  align?: 'left' | 'center' | 'right';
  dashed?: boolean;
  color?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MDividerProps>(), {
  direction: 'horizontal',
  content: '',
  align: 'center',
  dashed: false,
  color: '',
  customClass: '',
  customStyle: '',
});

const mergedStyle = computed(() => styleToString(props.customStyle));
const lineStyle = computed(() => (props.color ? `border-color: ${props.color};` : ''));
const verticalStyle = computed(() => {
  const colorPart = props.color ? `border-left-color: ${props.color};` : '';
  return `${colorPart} ${mergedStyle.value}`.trim();
});
</script>

<style lang="scss">
.m-divider {
  &--horizontal {
    display: flex;
    align-items: center;
    width: 100%;
    margin: 24rpx 0;
    color: var(--m-text-color-placeholder);
    font-size: var(--m-font-size-s, 24rpx);
  }

  &__line {
    flex: 1;
    height: 0;
    border-top: 1rpx solid var(--m-border-level-1-color);
  }

  &--dashed &__line {
    border-top-style: dashed;
  }

  &--align-left &__line--left {
    flex: 0 0 48rpx;
  }

  &--align-right &__line--right {
    flex: 0 0 48rpx;
  }

  &__content {
    padding: 0 20rpx;
    line-height: 1.2;
    flex-shrink: 0;
  }

  &--vertical {
    display: inline-block;
    width: 0;
    height: var(--m-divider-vertical-height, 26rpx);
    margin: 0 var(--m-divider-vertical-margin, 16rpx);
    vertical-align: middle;
    border-left: 1rpx solid var(--m-border-level-2-color);

    &.m-divider--dashed {
      border-left-style: dashed;
    }
  }
}
</style>
