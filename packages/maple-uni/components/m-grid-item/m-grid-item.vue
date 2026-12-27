<template>
  <view
    :class="[
      'm-grid-item',
      {
        'm-grid-item--bordered': showBorder,
        'm-grid-item--card': hasGutter,
      },
      customClass,
    ]"
    :style="mergedStyle"
    hover-class="m-grid-item--hover"
    :hover-stay-time="70"
    @click="emit('click', $event)"
  >
    <slot>
      <m-badge :dot="dot" :count="badge">
        <m-icon v-if="icon" :name="icon" size="46rpx" :color="iconColor || 'var(--m-primary-color)'" />
      </m-badge>
      <text v-if="text" class="m-grid-item__text">{{ text }}</text>
    </slot>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MGridItem',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, inject } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MBadge from '../m-badge/m-badge.vue';
import { M_GRID_KEY } from '../m-grid/types';
import MIcon from '../m-icon/m-icon.vue';

export interface MGridItemProps {
  text?: string;
  icon?: string;
  iconColor?: string;
  badge?: string | number;
  dot?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MGridItemProps>(), {
  text: '',
  icon: '',
  iconColor: '',
  badge: '',
  dot: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
}>();

const grid = inject(M_GRID_KEY, null);
const hasGutter = computed(() => (grid?.gutter.value || 0) > 0);
const showBorder = computed(() => Boolean(grid?.bordered.value) && !hasGutter.value);
const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-grid-item {
  padding: 28rpx 16rpx;
  box-sizing: border-box;
  background-color: var(--m-bg-color-container);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14rpx;
  text-align: center;

  &--bordered {
    border-right: 1rpx solid var(--m-border-level-1-color);
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &--card {
    border-radius: var(--m-radius-default);
    border: 2rpx solid var(--m-border-level-1-color);
  }

  &--hover {
    background-color: var(--m-bg-color-secondarycontainer);
  }

  &__text {
    font-size: var(--m-font-size-s, 24rpx);
    color: var(--m-text-color-primary);
    line-height: 1.3;
  }
}
</style>
