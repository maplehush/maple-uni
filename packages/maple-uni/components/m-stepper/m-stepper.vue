<template>
  <view
    :class="[
      'm-stepper',
      `m-stepper--${variant}`,
      `m-stepper--${size}`,
      { 'm-stepper--disabled': disabled },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <view
      :class="['m-stepper__btn', { 'm-stepper__btn--disabled': minusDisabled }]"
      :hover-class="minusDisabled ? 'none' : 'm-stepper__btn--hover'"
      @click="onStep(-1)"
    >
      <m-icon name="minus" size="26rpx" />
    </view>

    <input
      class="m-stepper__input"
      type="digit"
      :value="displayValue"
      :disabled="disabled || disableInput"
      @blur="onBlur"
    />

    <view
      :class="['m-stepper__btn', 'm-stepper__btn--plus', { 'm-stepper__btn--disabled': plusDisabled }]"
      :hover-class="plusDisabled ? 'none' : 'm-stepper__btn--hover'"
      @click="onStep(1)"
    >
      <m-icon name="plus" size="26rpx" />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MStepper',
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

export interface MStepperProps {
  modelValue?: number;
  min?: number;
  max?: number;
  step?: number;
  decimalLength?: number;
  variant?: 'default' | 'joined' | 'round';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  disableInput?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MStepperProps>(), {
  decimalLength: undefined,
  modelValue: 1,
  min: 0,
  max: 999,
  step: 1,
  variant: 'default',
  size: 'medium',
  disabled: false,
  disableInput: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
}>();

const minusDisabled = computed(() => props.disabled || props.modelValue <= props.min);
const plusDisabled = computed(() => props.disabled || props.modelValue >= props.max);
const mergedStyle = computed(() => styleToString(props.customStyle));

const decimalLength = computed(() => {
  const precision = props.decimalLength;
  return precision !== undefined && Number.isFinite(precision)
    ? Math.max(0, Math.min(15, Math.trunc(precision)))
    : undefined;
});
const displayValue = computed(() =>
  decimalLength.value === undefined ? String(props.modelValue) : props.modelValue.toFixed(decimalLength.value)
);

function clamp(val: number): number {
  const factor = 10 ** (decimalLength.value ?? 3);
  const fixed = Math.round(val * factor) / factor;
  return Math.min(props.max, Math.max(props.min, fixed));
}

function updateValue(next: number) {
  const clamped = clamp(next);
  if (clamped === props.modelValue) return;
  emit('update:modelValue', clamped);
  emit('change', clamped);
}

function onStep(dir: -1 | 1) {
  if (dir === -1 && minusDisabled.value) return;
  if (dir === 1 && plusDisabled.value) return;
  updateValue(props.modelValue + dir * props.step);
}

function onBlur(event: unknown) {
  const detail = (event as { detail?: { value?: string } })?.detail;
  const parsed = Number(detail?.value);
  if (Number.isNaN(parsed)) {
    updateValue(props.min);
    return;
  }
  updateValue(parsed);
}
</script>

<style lang="scss">
.m-stepper {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;

  --m-stepper-control-size: 56rpx;
  --m-stepper-input-width: 76rpx;
  --m-stepper-control-radius: var(--m-radius-small, 12rpx);

  vertical-align: middle;

  &--small {
    --m-stepper-control-size: 44rpx;
    --m-stepper-input-width: 64rpx;
  }

  &--large {
    --m-stepper-control-size: 68rpx;
    --m-stepper-input-width: 88rpx;
  }

  &--joined {
    --m-stepper-control-radius: 0;

    gap: 0;
    overflow: hidden;
    border: 2rpx solid var(--m-stepper-border-color, var(--m-border-level-1-color));
    border-radius: var(--m-radius-small, 12rpx);
  }

  &--round {
    --m-stepper-control-radius: 999rpx;
  }

  &--disabled {
    opacity: 0.5;
  }

  &__btn {
    width: var(--m-stepper-control-size);
    height: var(--m-stepper-control-size);
    border-radius: var(--m-stepper-control-radius);
    background-color: var(--m-bg-color-secondarycontainer);
    color: var(--m-stepper-btn-color, var(--m-text-color-primary));
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity var(--m-duration-fast, 160ms) ease;

    &--plus {
      background-color: var(--m-stepper-plus-bg, var(--m-bg-color-secondarycontainer));
      color: var(--m-stepper-plus-color, var(--m-stepper-btn-color, var(--m-text-color-primary)));
    }

    &--hover {
      opacity: 0.72;
    }

    &--disabled {
      color: var(--m-text-color-disabled);
      background-color: var(--m-bg-color-component-disabled);
    }
  }

  &__input {
    width: var(--m-stepper-input-width);
    height: var(--m-stepper-control-size);
    text-align: center;
    font-size: var(--m-font-size-base, 28rpx);
    font-weight: 600;
    color: var(--m-text-color-primary);
    background-color: var(--m-bg-color-secondarycontainer);
    border-radius: var(--m-stepper-control-radius);
  }
}

:host {
  display: inline-flex;
  vertical-align: middle;
}
</style>
