<template>
  <view :class="['m-cell-group', { 'm-cell-group--inset': inset }, customClass]" :style="mergedStyle">
    <text v-if="title" class="m-cell-group__title">{{ title }}</text>
    <view class="m-cell-group__body">
      <slot />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCellGroup',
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

export interface MCellGroupProps {
  title?: string;
  inset?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCellGroupProps>(), {
  title: '',
  inset: false,
  customClass: '',
  customStyle: '',
});

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-cell-group {
  width: 100%;

  &__title {
    display: block;
    padding: 0 8rpx 16rpx;
    font-size: var(--m-font-size-s, 24rpx);
    color: var(--m-text-color-secondary);
  }

  &__body {
    background-color: var(--m-bg-color-container);
    overflow: hidden;
  }

  &--inset &__body {
    border-radius: var(--m-radius-large);
    border: 2rpx solid var(--m-border-level-1-color);
  }
}
</style>
