<template>
  <view :class="['m-result', customClass]" :style="mergedStyle">
    <view :class="['m-result__icon', `m-result__icon--${theme}`]">
      <slot name="image">
        <m-icon :name="resolvedIcon" size="128rpx" color="currentColor" />
      </slot>
    </view>
    <text v-if="title" class="m-result__title">{{ title }}</text>
    <text v-if="description" class="m-result__desc">{{ description }}</text>
    <view v-if="$slots.default" class="m-result__actions">
      <slot />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MResult',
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

export type MResultTheme = 'default' | 'success' | 'warning' | 'error';

export interface MResultProps {
  theme?: MResultTheme;
  icon?: string;
  title?: string;
  description?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const ICON_MAP: Record<MResultTheme, string> = {
  default: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  error: 'circle-x',
};

const props = withDefaults(defineProps<MResultProps>(), {
  theme: 'default',
  icon: '',
  title: '',
  description: '',
  customClass: '',
  customStyle: '',
});

const resolvedIcon = computed(() => props.icon || ICON_MAP[props.theme]);
const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-result {
  width: 100%;
  padding: 56rpx 36rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  &__icon {
    &--default {
      color: var(--m-primary-color);
    }

    &--success {
      color: var(--m-success-color);
    }

    &--warning {
      color: var(--m-warning-color);
    }

    &--error {
      color: var(--m-danger-color);
    }
  }

  &__title {
    margin-top: 32rpx;
    font-size: 40rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
    line-height: 1.3;
  }

  &__desc {
    margin-top: 16rpx;
    max-width: 560rpx;
    font-size: 28rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.55;
  }

  &__actions {
    margin-top: 48rpx;
    width: 100%;
    display: flex;
    justify-content: center;
    gap: 20rpx;
  }
}
</style>
