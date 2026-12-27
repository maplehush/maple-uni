<template>
  <view :class="['m-loading', { 'm-loading--vertical': vertical }, customClass]" :style="mergedStyle">
    <m-icon name="loader-circle" :size="size" :color="iconColor" :spin="true" />
    <text v-if="text" class="m-loading__text">{{ text }}</text>
    <slot v-else />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MLoading',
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

export interface MLoadingProps {
  text?: string;
  size?: string | number;
  color?: string;
  vertical?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MLoadingProps>(), {
  text: '',
  size: '40rpx',
  color: '',
  vertical: false,
  customClass: '',
  customStyle: '',
});

const iconColor = computed(() => props.color || 'var(--m-primary-color)');
const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-loading {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  color: var(--m-text-color-secondary);

  &--vertical {
    flex-direction: column;
    gap: 14rpx;
  }

  &__text {
    font-size: var(--m-font-size-s, 24rpx);
    line-height: 1.3;
  }
}
</style>
