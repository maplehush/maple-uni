<template>
  <view
    :class="['m-textarea', { 'm-textarea--focused': focused, 'm-textarea--disabled': disabled }, customClass]"
    :style="mergedStyle"
    @touchstart="onControlTouchStart"
  >
    <textarea
      class="m-textarea__control"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled || readonly"
      :maxlength="maxlength"
      :auto-height="autoHeight"
      :cursor-color="cursorColor"
      placeholder-class="m-textarea__placeholder"
      @input="onInput"
      @focus="onFocus"
      @blur="onBlur"
    />
    <view v-if="indicator && maxlength > 0" class="m-textarea__count"> {{ modelValue.length }} / {{ maxlength }} </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MTextarea',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { useOptimisticFocus } from '../../common/composables/useOptimisticFocus';
import { styleToString } from '../../common/utils/unit';

export interface MTextareaProps {
  modelValue?: string;
  placeholder?: string;
  maxlength?: number;
  indicator?: boolean;
  autoHeight?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  cursorColor?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MTextareaProps>(), {
  modelValue: '',
  placeholder: '请输入内容...',
  maxlength: 200,
  indicator: false,
  autoHeight: false,
  disabled: false,
  readonly: false,
  cursorColor: '#1677ff',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  focus: [event: unknown];
  blur: [event: unknown];
}>();

const {
  focused,
  onTouchStart: onControlTouchStart,
  onNativeFocus,
  onNativeBlur,
} = useOptimisticFocus({
  disabled: () => props.disabled || props.readonly,
});
const mergedStyle = computed(() => styleToString(props.customStyle));

function onFocus(event: unknown) {
  onNativeFocus();
  emit('focus', event);
}

function onBlur(event: unknown) {
  onNativeBlur();
  emit('blur', event);
}

function onInput(event: unknown) {
  const detail = (event as { detail?: { value?: string } })?.detail;
  const val = detail?.value ?? '';
  emit('update:modelValue', val);
  emit('change', val);
}
</script>

<style lang="scss">
.m-textarea {
  position: relative;
  width: 100%;
  padding: 20rpx 24rpx;
  box-sizing: border-box;
  border-radius: var(--m-radius-default);
  background-color: var(--m-bg-color-container);
  border: 2rpx solid var(--m-border-level-1-color);
  transition:
    border-color 0.12s ease,
    box-shadow 0.12s ease;

  &--focused {
    border-color: var(--m-primary-color);
    box-shadow: 0 0 0 4rpx rgb(var(--m-primary-rgb) / 14%);
  }

  &--disabled {
    background-color: var(--m-bg-color-component-disabled);
    color: var(--m-text-color-disabled);
  }

  &__control {
    width: 100%;
    min-height: 120rpx;
    font-size: var(--m-font-size-base, 28rpx);
    line-height: 1.5;
    color: var(--m-text-color-primary);
  }

  &__placeholder {
    color: var(--m-text-color-placeholder);
  }

  &__count {
    margin-top: 12rpx;
    text-align: right;
    font-size: var(--m-font-size-xs, 22rpx);
    color: var(--m-text-color-placeholder);
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
