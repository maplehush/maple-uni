<template>
  <view
    :class="[
      'm-segmented',
      `m-segmented--${size}`,
      `m-segmented--${variant}`,
      { 'm-segmented--block': block, 'm-segmented--disabled': disabled },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <view class="m-segmented__track">
      <view v-if="activeIndex >= 0" class="m-segmented__thumb" :style="thumbStyle" />

      <view
        v-for="item in options"
        :key="item.value"
        :class="[
          'm-segmented__item',
          {
            'm-segmented__item--active': item.value === modelValue,
            'm-segmented__item--disabled': disabled || item.disabled,
          },
        ]"
        @click="onSelect(item)"
      >
        <text class="m-segmented__label">{{ item.label }}</text>
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSegmented',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { styleToString } from '../../common/utils/unit';
import type { MSegmentedOption, MSegmentedProps, MSegmentedValue } from './types';

const props = withDefaults(defineProps<MSegmentedProps>(), {
  modelValue: '',
  options: () => [],
  size: 'medium',
  variant: 'card',
  block: true,
  disabled: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: MSegmentedValue];
  change: [payload: { value: MSegmentedValue; option: MSegmentedOption }];
}>();

const activeIndex = computed(() => props.options.findIndex((o) => o.value === props.modelValue));
const mergedStyle = computed(() => styleToString(props.customStyle));

const thumbStyle = computed(() => {
  const count = Math.max(1, props.options.length);
  const widthPct = 100 / count;
  const idx = Math.max(0, activeIndex.value);
  return `width: ${widthPct}%; transform: translate3d(${idx * 100}%, 0, 0);`;
});

function onSelect(item: MSegmentedOption) {
  if (props.disabled || item.disabled || item.value === props.modelValue) return;
  emit('update:modelValue', item.value);
  emit('change', { value: item.value, option: item });
}
</script>

<style lang="scss">
@use '../../styles/mixins' as *;

.m-segmented {
  display: inline-flex;
  padding: 6rpx;
  box-sizing: border-box;
  border-radius: var(--m-radius-default);
  background-color: var(--m-bg-color-secondarycontainer);

  &--block {
    display: flex;
    width: 100%;
  }

  &--disabled {
    opacity: 0.55;
  }

  &__track {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
  }

  &__thumb {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    border-radius: var(--m-radius-small);
    background-color: var(--m-bg-color-container);
    box-shadow: 0 4rpx 12rpx rgb(0 0 0 / 8%);
    transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }

  &--primary &__thumb {
    background-color: var(--m-primary-color);
    box-shadow: 0 4rpx 12rpx rgb(var(--m-primary-rgb) / 28%);
  }

  &__item {
    position: relative;
    z-index: 1;
    flex: 1;
    min-width: 0;
    height: 60rpx;
    padding: 0 20rpx;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 26rpx;
    font-weight: 500;
    color: var(--m-text-color-secondary);
    transition: color var(--m-duration-fast, 160ms) ease;

    &--active {
      color: var(--m-text-color-primary);
      font-weight: 700;
    }

    &--disabled {
      color: var(--m-text-color-disabled);
    }
  }

  &--primary &__item--active {
    color: #fff;
  }

  &__label {
    @include m-ellipsis(1);
  }

  &--small &__item {
    height: 50rpx;
    padding: 0 16rpx;
    font-size: 24rpx;
  }

  &--large &__item {
    height: 72rpx;
    padding: 0 26rpx;
    font-size: 28rpx;
  }
}
</style>
