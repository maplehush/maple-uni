<template>
  <view
    :class="['m-cell', { 'm-cell--bordered': bordered, 'm-cell--clickable': isLink || clickable }, customClass]"
    :style="mergedStyle"
    :hover-class="isLink || clickable ? 'm-cell--hover' : 'none'"
    :hover-stay-time="70"
    @click="emit('click', $event)"
  >
    <view v-if="icon || $slots.icon" class="m-cell__icon">
      <m-icon v-if="icon" :name="icon" size="38rpx" color="var(--m-primary-color)" />
      <slot v-else name="icon" />
    </view>

    <view class="m-cell__left">
      <text v-if="title" class="m-cell__title">{{ title }}</text>
      <slot v-else name="title" />
      <text v-if="description" class="m-cell__desc">{{ description }}</text>
    </view>

    <view class="m-cell__right">
      <text v-if="value !== ''" class="m-cell__value">{{ value }}</text>
      <slot />
      <m-icon v-if="isLink" name="chevron-right" size="34rpx" color="var(--m-text-color-placeholder)" />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCell',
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
import MIcon from '../m-icon/m-icon.vue';

export interface MCellProps {
  title?: string;
  value?: string | number;
  description?: string;
  icon?: string;
  isLink?: boolean;
  clickable?: boolean;
  bordered?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCellProps>(), {
  title: '',
  value: '',
  description: '',
  icon: '',
  isLink: false,
  clickable: false,
  bordered: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
}>();

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-cell {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 28rpx 32rpx;
  box-sizing: border-box;
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);

  &--bordered::after {
    content: '';
    position: absolute;
    left: 32rpx;
    right: 32rpx;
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

  &__icon {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  &__left {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6rpx;
  }

  &__title {
    font-size: var(--m-font-size-base, 28rpx);
    font-weight: 500;
    line-height: 1.35;
  }

  &__desc {
    font-size: var(--m-font-size-s, 24rpx);
    color: var(--m-text-color-secondary);
    line-height: 1.35;
  }

  &__right {
    display: inline-flex;
    align-items: center;
    gap: 10rpx;
    flex-shrink: 0;
  }

  &__value {
    font-size: var(--m-font-size-base, 28rpx);
    color: var(--m-text-color-secondary);
  }
}
</style>
