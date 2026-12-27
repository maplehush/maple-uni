<template>
  <view
    :class="[
      'm-radio-group',
      `m-radio-group--${direction}`,
      { 'm-radio-group--button': optionType === 'button' },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MRadioGroup',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, provide } from 'vue';
import { styleToString } from '../../common/utils/unit';
import { M_RADIO_GROUP_KEY, type MRadioValue, type MRadioOptionType, type MRadioButtonStyle } from './types';

export interface MRadioGroupProps {
  modelValue?: MRadioValue;
  disabled?: boolean;
  optionType?: MRadioOptionType;
  buttonStyle?: MRadioButtonStyle;
  direction?: 'vertical' | 'horizontal';
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MRadioGroupProps>(), {
  modelValue: '',
  disabled: false,
  direction: 'vertical',
  optionType: 'default',
  buttonStyle: 'outline',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: MRadioValue];
  change: [value: MRadioValue];
}>();

function selectValue(name: MRadioValue) {
  if (props.disabled || props.modelValue === name) return;
  emit('update:modelValue', name);
  emit('change', name);
}

provide(M_RADIO_GROUP_KEY, {
  modelValue: computed(() => props.modelValue),
  disabled: computed(() => props.disabled),
  optionType: computed(() => props.optionType),
  buttonStyle: computed(() => props.buttonStyle),
  selectValue,
});

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-radio-group {
  display: flex;
  flex-direction: column;
  gap: 22rpx;

  &--horizontal {
    flex-flow: row wrap;
    gap: 24rpx 32rpx;
  }

  &--button {
    flex-flow: row nowrap;
    gap: 0;
  }
}

:host {
  display: block;
}
</style>
