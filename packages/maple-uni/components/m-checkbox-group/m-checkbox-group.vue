<template>
  <view :class="['m-checkbox-group', `m-checkbox-group--${direction}`, customClass]" :style="mergedStyle">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCheckboxGroup',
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
import { M_CHECKBOX_GROUP_KEY, type MCheckboxValue } from './types';

export interface MCheckboxGroupProps {
  modelValue?: MCheckboxValue[];
  disabled?: boolean;
  max?: number;
  direction?: 'vertical' | 'horizontal';
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCheckboxGroupProps>(), {
  modelValue: () => [],
  disabled: false,
  max: 0,
  direction: 'vertical',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: MCheckboxValue[]];
  change: [value: MCheckboxValue[]];
}>();

function toggleValue(name: MCheckboxValue) {
  const current = [...props.modelValue];
  const idx = current.indexOf(name);
  if (idx > -1) {
    current.splice(idx, 1);
  } else {
    if (props.max > 0 && current.length >= props.max) return;
    current.push(name);
  }
  emit('update:modelValue', current);
  emit('change', current);
}

provide(M_CHECKBOX_GROUP_KEY, {
  modelValue: computed(() => props.modelValue),
  disabled: computed(() => props.disabled),
  max: computed(() => props.max),
  toggleValue,
});

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 22rpx;

  &--horizontal {
    flex-flow: row wrap;
    gap: 24rpx 32rpx;
  }
}
</style>
