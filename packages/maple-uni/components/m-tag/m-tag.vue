<template>
  <view
    :class="[
      'm-tag',
      `m-tag--theme-${theme}`,
      `m-tag--variant-${variant}`,
      `m-tag--size-${size}`,
      { 'm-tag--round': round },
      customClass,
    ]"
    :style="mergedStyle"
    @click="emit('click', $event)"
  >
    <view class="m-tag__text">
      <slot />
    </view>
    <view v-if="closable" class="m-tag__close" @click.stop="emit('close')">
      <m-icon name="x" size="22rpx" />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MTag',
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

export type MTagTheme = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type MTagVariant = 'light' | 'solid' | 'outline';
export type MTagSize = 'small' | 'medium' | 'large';

export interface MTagProps {
  theme?: MTagTheme;
  variant?: MTagVariant;
  size?: MTagSize;
  round?: boolean;
  closable?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MTagProps>(), {
  theme: 'default',
  variant: 'light',
  size: 'medium',
  round: false,
  closable: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
  close: [];
}>();

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-tag {
  --m-tag-color: var(--m-text-color-secondary);
  --m-tag-rgb: 82 82 91;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  box-sizing: border-box;
  border-radius: var(--m-radius-small, 12rpx);
  border: 2rpx solid transparent;
  font-weight: 500;
  line-height: 1;
  vertical-align: middle;

  &--theme-primary {
    --m-tag-color: var(--m-primary-color);
    --m-tag-rgb: var(--m-primary-rgb);
  }

  &--theme-success {
    --m-tag-color: var(--m-success-color);
    --m-tag-rgb: var(--m-success-rgb);
  }

  &--theme-warning {
    --m-tag-color: var(--m-warning-color);
    --m-tag-rgb: var(--m-warning-rgb);
  }

  &--theme-danger {
    --m-tag-color: var(--m-danger-color);
    --m-tag-rgb: var(--m-danger-rgb);
  }

  &--variant-light {
    background-color: rgb(var(--m-tag-rgb) / 12%);
    color: var(--m-tag-color);

    &.m-tag--theme-default {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }

  &--variant-solid {
    background-color: var(--m-tag-color);
    color: var(--m-text-color-anti);
  }

  &--variant-outline {
    background-color: transparent;
    border-color: var(--m-tag-color);
    color: var(--m-tag-color);

    &.m-tag--theme-default {
      border-color: var(--m-border-level-2-color);
    }
  }

  &--size-small {
    height: 40rpx;
    padding: 0 14rpx;
    font-size: 20rpx;
  }

  &--size-medium {
    height: 48rpx;
    padding: 0 18rpx;
    font-size: 24rpx;
  }

  &--size-large {
    height: 56rpx;
    padding: 0 22rpx;
    font-size: 26rpx;
  }

  &--round {
    border-radius: var(--m-radius-round);
  }

  &__text {
    display: inline-flex;
    align-items: center;
    line-height: 1;
  }

  &__close {
    display: inline-flex;
    align-items: center;
    opacity: 0.75;
  }
}
</style>
