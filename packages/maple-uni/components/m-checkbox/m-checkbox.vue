<template>
  <view
    :class="['m-checkbox', { 'm-checkbox--checked': isChecked, 'm-checkbox--disabled': isDisabled }, customClass]"
    :style="mergedStyle"
    @click="onClick"
  >
    <view
      :class="[
        'm-checkbox__box',
        `m-checkbox__box--${shape}`,
        { 'm-checkbox__box--checked': isChecked, 'm-checkbox__box--disabled': isDisabled },
      ]"
    >
      <view v-if="isChecked" class="m-checkbox__check" />
    </view>
    <view v-if="label || $slots.default" class="m-checkbox__label">
      <text v-if="label">{{ label }}</text>
      <slot v-else />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCheckbox',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, inject, ref } from 'vue';
import { styleToString } from '../../common/utils/unit';
import { M_CHECKBOX_GROUP_KEY, type MCheckboxValue } from '../m-checkbox-group/types';

export interface MCheckboxProps {
  modelValue?: boolean;
  defaultChecked?: boolean;
  name?: MCheckboxValue;
  label?: string;
  shape?: 'square' | 'round';
  disabled?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCheckboxProps>(), {
  modelValue: undefined,
  defaultChecked: false,
  name: '',
  label: '',
  shape: 'square',
  disabled: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  change: [value: boolean];
}>();

const group = inject(M_CHECKBOX_GROUP_KEY, null);

const isDisabled = computed(() => props.disabled || Boolean(group?.disabled.value));

const innerChecked = ref(props.defaultChecked);
const isChecked = computed(() => {
  if (group) {
    return group.modelValue.value.includes(props.name);
  }
  return props.modelValue === undefined ? innerChecked.value : Boolean(props.modelValue);
});

const mergedStyle = computed(() => styleToString(props.customStyle));

function onClick() {
  if (isDisabled.value) return;
  if (group) {
    group.toggleValue(props.name);
    return;
  }
  const next = !isChecked.value;
  if (props.modelValue === undefined) innerChecked.value = next;
  emit('update:modelValue', next);
  emit('change', next);
}
</script>

<style lang="scss">
@use '../../styles/mixins' as *;

.m-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 16rpx;
  color: var(--m-text-color-primary);
  vertical-align: middle;

  &__label {
    font-size: var(--m-font-size-base, 28rpx);
    line-height: 1.4;
  }

  &--disabled {
    color: var(--m-text-color-disabled);
  }

  &__box {
    position: relative;
    width: 38rpx;
    height: 38rpx;
    box-sizing: border-box;
    border: 2rpx solid var(--m-border-level-2-color);
    background-color: var(--m-bg-color-container);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition:
      background-color 0.18s ease,
      border-color 0.18s ease;

    &--square {
      border-radius: 10rpx;
    }

    &--round,
    &--circle {
      border-radius: 50%;
    }

    &--checked {
      border-color: var(--m-primary-color);
      background-color: var(--m-primary-color);
      color: #fff;
    }

    &--disabled {
      border-color: var(--m-border-level-1-color);
      background-color: var(--m-bg-color-component-disabled);
      color: var(--m-text-color-disabled);
    }
  }

  &__check {
    @include m-check-mask(26rpx);

    transform-origin: center;
    animation: m-checkbox-pop 0.18s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

@keyframes m-checkbox-pop {
  from {
    opacity: 0;
    transform: scale(0.6);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

:host {
  display: inline-flex;
}
</style>
