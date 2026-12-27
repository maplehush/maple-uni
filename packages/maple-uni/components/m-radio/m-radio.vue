<template>
  <view
    :class="[
      'm-radio',
      {
        'm-radio--checked': checked,
        'm-radio--disabled': isDisabled,
        'm-radio--button': isButton,
        'm-radio--button-solid': isButton && buttonStyle === 'solid',
      },
      customClass,
    ]"
    :style="mergedStyle"
    @click="onClick"
  >
    <view
      v-if="!isButton"
      :class="['m-radio__icon', `m-radio__icon--${resolvedShape}`, { 'm-radio__icon--checked': checked }]"
    >
      <view v-if="checked && icon === 'dot'" class="m-radio__dot" />
      <view v-else-if="checked && icon === 'check'" class="m-radio__check" />
    </view>

    <text class="m-radio__label">
      <slot>{{ label }}</slot>
    </text>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MRadio',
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
import { M_RADIO_GROUP_KEY, type MRadioValue } from '../m-radio-group/types';

export interface MRadioProps {
  name: MRadioValue;
  label?: string;
  icon?: 'dot' | 'check';
  shape?: 'circle' | 'square';
  disabled?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MRadioProps>(), {
  label: '',
  icon: 'dot',
  shape: undefined,
  disabled: false,
  customClass: '',
  customStyle: '',
});

const group = inject(M_RADIO_GROUP_KEY, null);
const checked = computed(() => group?.modelValue.value === props.name);
const isDisabled = computed(() => props.disabled || Boolean(group?.disabled.value));
const isButton = computed(() => group?.optionType.value === 'button');
const buttonStyle = computed(() => group?.buttonStyle.value || 'outline');
const resolvedShape = computed(() => props.shape || (props.icon === 'check' ? 'square' : 'circle'));
const mergedStyle = computed(() => styleToString(props.customStyle));

function onClick() {
  if (isDisabled.value || !group) return;
  group.selectValue(props.name);
}
</script>

<style lang="scss">
@use '../../styles/mixins' as *;

.m-radio {
  display: inline-flex;
  align-items: center;
  gap: 14rpx;
  font-size: 28rpx;
  color: var(--m-text-color-primary);

  &--disabled {
    color: var(--m-text-color-disabled);
    opacity: 0.6;
  }

  &__icon {
    width: 38rpx;
    height: 38rpx;
    border: 2rpx solid var(--m-border-level-2-color);
    background-color: var(--m-bg-color-container);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    flex-shrink: 0;
    transition: all var(--m-duration-fast, 160ms) ease;

    &--circle {
      border-radius: 50%;
    }

    &--square {
      border-radius: 10rpx;
    }

    &--checked {
      border-color: var(--m-primary-color);
      background-color: var(--m-primary-color);
      color: #fff;
    }
  }

  &__dot {
    width: 14rpx;
    height: 14rpx;
    border-radius: 50%;
    background-color: #fff;
  }

  &__check {
    @include m-check-mask(26rpx);
  }

  /* 连体按钮组形态 */
  &--button {
    height: 68rpx;
    padding: 0 28rpx;
    gap: 0;
    border: 2rpx solid var(--m-border-level-1-color);
    background-color: var(--m-bg-color-container);
    color: var(--m-text-color-primary);
    box-sizing: border-box;
    margin-left: -2rpx;

    &:first-child {
      margin-left: 0;
      border-top-left-radius: 14rpx;
      border-bottom-left-radius: 14rpx;
    }

    &:last-child {
      border-top-right-radius: 14rpx;
      border-bottom-right-radius: 14rpx;
    }

    &.m-radio--checked {
      position: relative;
      z-index: 2;
      border-color: var(--m-primary-color);
      color: var(--m-primary-color);
      font-weight: 600;
    }

    &.m-radio--button-solid.m-radio--checked {
      background-color: var(--m-primary-color);
      color: #fff;
    }
  }
}

:host {
  display: inline-flex;
}
</style>
