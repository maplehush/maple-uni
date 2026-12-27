<template>
  <view
    :class="[
      'm-switch',
      `m-switch--${size}`,
      {
        'm-switch--checked': isChecked,
        'm-switch--disabled': disabled,
        'm-switch--loading': loading,
      },
      customClass,
    ]"
    :style="mergedStyle"
    @click="onToggle"
  >
    <view class="m-switch__thumb">
      <m-icon
        v-if="loading"
        name="loader-circle"
        :size="loadingIconSize"
        :color="isChecked ? 'var(--m-primary-color)' : 'var(--m-text-color-placeholder)'"
        :spin="true"
      />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSwitch',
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

export type MSwitchSize = 'small' | 'medium' | 'large';

export interface MSwitchProps {
  modelValue?: boolean;
  disabled?: boolean;
  loading?: boolean;
  size?: MSwitchSize;
  activeColor?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSwitchProps>(), {
  modelValue: false,
  disabled: false,
  loading: false,
  size: 'medium',
  activeColor: '',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  change: [value: boolean];
}>();

const isChecked = computed(() => Boolean(props.modelValue));
const loadingIconSize = computed(() => (props.size === 'small' ? '20rpx' : props.size === 'large' ? '28rpx' : '24rpx'));

const mergedStyle = computed(() => {
  const bg = isChecked.value && props.activeColor ? `background-color: ${props.activeColor};` : '';
  const extra = styleToString(props.customStyle);
  return `${bg} ${extra}`.trim();
});

function onToggle() {
  if (props.disabled || props.loading) return;
  const next = !isChecked.value;
  emit('update:modelValue', next);
  emit('change', next);
}
</script>

<style lang="scss">
.m-switch {
  --m-switch-w: 92rpx;
  --m-switch-h: 52rpx;
  --m-switch-thumb: 44rpx;

  position: relative;
  display: inline-flex;
  align-items: center;
  width: var(--m-switch-w);
  height: var(--m-switch-h);
  padding: 4rpx;
  box-sizing: border-box;
  border-radius: var(--m-radius-round);
  background-color: var(--m-bg-color-component);
  transition: background-color var(--m-duration-fast, 160ms) ease;
  vertical-align: middle;

  &--small {
    --m-switch-w: 76rpx;
    --m-switch-h: 42rpx;
    --m-switch-thumb: 34rpx;
  }

  &--large {
    --m-switch-w: 108rpx;
    --m-switch-h: 60rpx;
    --m-switch-thumb: 52rpx;
  }

  &--checked {
    background-color: var(--m-primary-color);
  }

  &--disabled {
    opacity: 0.45;
  }

  &__thumb {
    width: var(--m-switch-thumb);
    height: var(--m-switch-thumb);
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0 4rpx 10rpx rgb(0 0 0 / 16%);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform var(--m-duration-fast, 160ms) var(--m-ease-standard, ease);
  }

  &--checked &__thumb {
    transform: translateX(calc(var(--m-switch-w) - var(--m-switch-thumb) - 8rpx));
  }
}
</style>
