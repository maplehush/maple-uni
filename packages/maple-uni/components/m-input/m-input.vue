<template>
  <view :class="['m-input-wrap', customClass]" :style="mergedStyle">
    <view
      :class="[
        'm-input',
        `m-input--${variant}`,
        {
          'm-input--focused': focused,
          'm-input--error': Boolean(errorMessage),
          'm-input--disabled': disabled,
        },
      ]"
      @touchstart="onControlTouchStart"
    >
      <view v-if="label" class="m-input__label" :style="labelStyle">
        <text v-if="required" class="m-input__required">*</text>
        <text>{{ label }}</text>
      </view>

      <slot name="prefix" />

      <input
        class="m-input__control"
        :value="String(modelValue ?? '')"
        :type="nativeType"
        :password="password && !passwordVisible"
        :placeholder="placeholder"
        :disabled="disabled || readonly"
        :maxlength="maxlength"
        :cursor-color="cursorColor"
        placeholder-class="m-input__placeholder"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
        @confirm="onConfirm"
      />

      <view
        v-if="clearable && !disabled && !readonly && String(modelValue ?? '').length > 0"
        class="m-input__action"
        @touchstart.stop
        @click.stop="onClear"
      >
        <m-icon name="circle-x" size="32rpx" color="var(--m-text-color-placeholder)" />
      </view>

      <view v-if="password" class="m-input__action" @touchstart.stop @click.stop="onPasswordToggle">
        <m-icon :name="passwordVisible ? 'eye' : 'eye-off'" size="34rpx" color="var(--m-text-color-secondary)" />
      </view>

      <view v-if="$slots.suffix" class="m-input__suffix" @touchstart.stop><slot name="suffix" /></view>
    </view>

    <text v-if="errorMessage" class="m-input__error">{{ errorMessage }}</text>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MInput',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref } from 'vue';
import { useOptimisticFocus } from '../../common/composables/useOptimisticFocus';
import { addUnit, styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';

export interface MInputProps {
  modelValue?: string | number;
  label?: string;
  labelWidth?: string | number;
  placeholder?: string;
  type?: 'text' | 'number' | 'digit' | 'idcard';
  variant?: 'outlined' | 'filled' | 'underlined' | 'borderless';
  password?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  maxlength?: number;
  errorMessage?: string;
  cursorColor?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MInputProps>(), {
  modelValue: '',
  label: '',
  labelWidth: '148rpx',
  placeholder: '请输入',
  type: 'text',
  variant: 'outlined',
  password: false,
  clearable: false,
  disabled: false,
  readonly: false,
  required: false,
  maxlength: 140,
  errorMessage: '',
  cursorColor: '#1677ff',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  clear: [];
  focus: [event: unknown];
  blur: [event: unknown];
  confirm: [value: string];
}>();

const {
  focused,
  onTouchStart: onControlTouchStart,
  onNativeFocus,
  onNativeBlur,
} = useOptimisticFocus({
  disabled: () => props.disabled || props.readonly,
});
const passwordVisible = ref(false);

const nativeType = computed(() => (props.password ? 'text' : props.type));
const labelStyle = computed(() => (props.labelWidth ? `width: ${addUnit(props.labelWidth)};` : ''));
const mergedStyle = computed(() => styleToString(props.customStyle));

function onInput(event: unknown) {
  const detail = (event as { detail?: { value?: string } })?.detail;
  const val = detail?.value ?? '';
  emit('update:modelValue', val);
  emit('change', val);
}

function onFocus(event: unknown) {
  onNativeFocus();
  emit('focus', event);
}

function onBlur(event: unknown) {
  onNativeBlur();
  emit('blur', event);
}

function onConfirm(event: unknown) {
  const detail = (event as { detail?: { value?: string } })?.detail;
  emit('confirm', detail?.value ?? String(props.modelValue ?? ''));
}

function onPasswordToggle() {
  if (props.disabled || props.readonly) return;
  passwordVisible.value = !passwordVisible.value;
}

function onClear() {
  if (props.disabled || props.readonly) return;
  emit('update:modelValue', '');
  emit('change', '');
  emit('clear');
}
</script>

<style lang="scss">
.m-input-wrap {
  width: 100%;
}

.m-input {
  display: flex;
  align-items: center;
  gap: 16rpx;
  min-height: 84rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  border-radius: var(--m-radius-default);
  background-color: var(--m-bg-color-container);
  border: 2rpx solid var(--m-border-level-1-color);
  transition:
    border-color 0.12s ease,
    box-shadow 0.12s ease;

  &--filled {
    background-color: var(--m-bg-color-secondarycontainer);
    border-color: transparent;
  }

  &--underlined {
    background-color: transparent;
    border-radius: 0;
    border: none;
    border-bottom: 2rpx solid var(--m-border-level-1-color);
  }

  &--borderless {
    background-color: transparent;
    border-color: transparent;
  }

  &--focused {
    border-color: var(--m-primary-color);
    box-shadow: 0 0 0 4rpx rgb(var(--m-primary-rgb) / 14%);

    &.m-input--underlined,
    &.m-input--borderless {
      box-shadow: none;
    }
  }

  &--error {
    border-color: var(--m-danger-color);
    box-shadow: 0 0 0 4rpx rgb(var(--m-danger-rgb) / 14%);
  }

  &--disabled {
    background-color: var(--m-bg-color-component-disabled);
    color: var(--m-text-color-disabled);
  }

  &__label {
    flex-shrink: 0;
    font-size: var(--m-font-size-base, 28rpx);
    font-weight: 500;
    color: var(--m-text-color-primary);
    display: inline-flex;
    align-items: center;
    gap: 4rpx;
  }

  &__required {
    color: var(--m-danger-color);
  }

  &__control {
    flex: 1;
    min-width: 0;
    height: 80rpx;
    font-size: var(--m-font-size-base, 28rpx);
    color: var(--m-text-color-primary);
  }

  &__placeholder {
    color: var(--m-text-color-placeholder);
  }

  &__suffix {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  &__action {
    display: inline-flex;
    align-items: center;
    padding: 8rpx 4rpx;
    flex-shrink: 0;
  }

  &__error {
    display: block;
    margin-top: 8rpx;
    padding-left: 8rpx;
    font-size: var(--m-font-size-xs, 22rpx);
    color: var(--m-danger-color);
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
