<template>
  <button
    :class="[
      'm-btn',
      `m-btn--color-${color}`,
      `m-btn--variant-${variant}`,
      `m-btn--size-${size}`,
      `m-btn--shape-${shape}`,
      {
        'm-btn--block': block,
        'm-btn--disabled': disabled,
        'm-btn--loading': loading && !disabled,
      },
      customClass,
    ]"
    :style="mergedStyle"
    :disabled="disabled"
    :open-type="isBlocked ? undefined : openType || undefined"
    :hover-class="isBlocked ? 'none' : 'm-btn--hover'"
    :hover-stay-time="70"
    @click="onTap"
  >
    <m-icon v-if="loading" name="loader-circle" :size="iconSize" :spin="true" custom-class="m-btn__icon" />
    <m-icon v-else-if="icon" :name="icon" :size="iconSize" custom-class="m-btn__icon" />
    <view v-if="$slots.default" class="m-btn__content">
      <slot />
    </view>
  </button>
</template>

<script lang="ts">
export default {
  name: 'MButton',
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
import MIcon from '../m-icon/m-icon.vue';
import type { MButtonProps } from './types';

const props = withDefaults(defineProps<MButtonProps>(), {
  color: 'default',
  variant: 'solid',
  size: 'medium',
  shape: 'round',
  block: false,
  disabled: false,
  loading: false,
  icon: '',
  openType: '',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
}>();

const isBlocked = computed(() => props.disabled || props.loading);
const iconSize = computed(() => (props.size === 'small' ? '28rpx' : props.size === 'large' ? '36rpx' : '32rpx'));
const mergedStyle = computed(() => styleToString(props.customStyle));

function onTap(event: unknown) {
  if (isBlocked.value) return;
  emit('click', event);
}
</script>

<style lang="scss">
@use '../../styles/mixins' as *;

/* 支付宝小程序不支持 virtualHost，对宿主标签做行内排布兜底 */
:host {
  display: inline-flex;
  vertical-align: middle;
}

.m-btn {
  @include m-button-reset;

  --m-btn-color: var(--m-text-color-primary, #18181b);
  --m-btn-rgb: 24 24 27;
  --m-btn-bg: var(--m-bg-color-container, #fff);
  --m-btn-border: var(--m-border-level-2-color, #d4d4d8);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  font-weight: 600;
  white-space: nowrap;
  vertical-align: middle;
  transition:
    transform var(--m-duration-fast, 160ms) var(--m-ease-standard, ease),
    opacity var(--m-duration-fast, 160ms) ease,
    background-color var(--m-duration-fast, 160ms) ease;

  /* 语义色变量映射 */
  &--color-primary {
    --m-btn-color: var(--m-primary-color, #1677ff);
    --m-btn-rgb: var(--m-primary-rgb, 22 119 255);
  }

  &--color-danger {
    --m-btn-color: var(--m-danger-color, #ef4444);
    --m-btn-rgb: var(--m-danger-rgb, 239 68 68);
  }

  &--color-success {
    --m-btn-color: var(--m-success-color, #16a34a);
    --m-btn-rgb: var(--m-success-rgb, 22 163 74);
  }

  &--color-warning {
    --m-btn-color: var(--m-warning-color, #d97706);
    --m-btn-rgb: var(--m-warning-rgb, 217 119 6);
  }

  /* 5 种正交形态 */
  &--variant-solid {
    background-color: var(--m-btn-color);
    color: var(--m-text-color-anti, #fff);
    border: 2rpx solid var(--m-btn-color);

    &.m-btn--color-default {
      background-color: var(--m-bg-color-container, #fff);
      color: var(--m-text-color-primary, #18181b);
      border-color: var(--m-border-level-2-color, #d4d4d8);
    }
  }

  &--variant-outlined {
    background-color: transparent;
    color: var(--m-btn-color);
    border: 2rpx solid var(--m-btn-color);

    &.m-btn--color-default {
      border-color: var(--m-border-level-2-color, #d4d4d8);
    }
  }

  &--variant-dashed {
    background-color: transparent;
    color: var(--m-btn-color);
    border: 2rpx dashed var(--m-btn-color);

    &.m-btn--color-default {
      border-color: var(--m-border-level-2-color, #d4d4d8);
    }
  }

  &--variant-light {
    background-color: rgb(var(--m-btn-rgb) / 10%);
    color: var(--m-btn-color);
    border: 2rpx solid transparent;

    &.m-btn--color-default {
      background-color: var(--m-bg-color-secondarycontainer, #f3f4f6);
    }
  }

  &--variant-text {
    background-color: transparent;
    color: var(--m-btn-color);
    border: 2rpx solid transparent;
  }

  /* 尺寸 */
  &--size-small {
    height: 60rpx;
    padding: 0 24rpx;
    font-size: var(--m-font-size-s, 24rpx);
  }

  &--size-medium {
    height: 76rpx;
    padding: 0 32rpx;
    font-size: var(--m-font-size-base, 28rpx);
  }

  &--size-large {
    height: 92rpx;
    padding: 0 40rpx;
    font-size: var(--m-font-size-m, 32rpx);
  }

  /* 形状 */
  &--shape-round {
    border-radius: var(--m-radius-round, 9999rpx);
  }

  &--shape-rectangle {
    border-radius: var(--m-radius-default, 16rpx);
  }

  &--shape-circle {
    padding: 0;
    border-radius: 50%;

    &.m-btn--size-small {
      width: 60rpx;
    }

    &.m-btn--size-medium {
      width: 76rpx;
    }

    &.m-btn--size-large {
      width: 92rpx;
    }
  }

  &--block {
    display: flex;
    width: 100%;
  }

  &--hover {
    opacity: 0.84;
    transform: scale(0.98);
  }

  /* 加载态：保留原色彩与形态，仅柔和降透明度 */
  &--loading {
    opacity: 0.72;
  }

  /* 禁用态：统一中性灰底灰字；文字按钮保留透明底 */
  &--disabled {
    background-color: var(--m-bg-color-component-disabled, #f0f1f3) !important;
    border-color: transparent !important;
    color: var(--m-text-color-disabled, #b4b6bd) !important;
    opacity: 1 !important;

    &.m-btn--variant-text {
      background-color: transparent !important;
    }
  }

  &__content {
    display: inline-flex;
    align-items: center;
    line-height: 1;
  }
}
</style>
