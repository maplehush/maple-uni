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
      @touchstart="onFieldTouchStart"
    >
      <view v-if="label" class="m-input__label" :style="labelStyle">
        <text v-if="required" class="m-input__required">*</text>
        <text>{{ label }}</text>
      </view>

      <slot name="prefix" />

      <input
        v-if="inputMounted"
        class="m-input__control"
        :value="innerValue"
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
        v-if="showClear"
        class="m-input__action m-input__action--clear"
        data-eventsync="true"
        aria-label="清除输入"
        @touchstart="onActionTouchStart"
        @tap.stop="onClear"
      >
      </view>

      <view v-if="password" class="m-input__action" @touchstart="onActionTouchStart" @click.stop="onPasswordToggle">
        <m-icon :name="passwordVisible ? 'eye' : 'eye-off'" size="34rpx" color="var(--m-text-color-secondary)" />
      </view>

      <view v-if="$slots.suffix" class="m-input__suffix" @touchstart="onActionTouchStart"><slot name="suffix" /></view>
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
import { useNativeInputActions } from '../../common/composables/useNativeInputActions';
import { useOptimisticFocus } from '../../common/composables/useOptimisticFocus';
import { addUnit, styleToString } from '../../common/utils/unit';
import { useVModel } from '../../common/composables/useVModel';
import MIcon from '../m-icon/m-icon.vue';

export interface MInputProps {
  modelValue?: string | number;
  defaultValue?: string | number;
  label?: string;
  labelWidth?: string | number;
  placeholder?: string;
  type?: 'text' | 'number' | 'digit' | 'idcard';
  variant?: 'outlined' | 'filled' | 'underlined' | 'borderless';
  password?: boolean;
  clearable?: boolean;
  clearTrigger?: 'always' | 'focus';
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
  modelValue: undefined,
  defaultValue: '',
  label: '',
  labelWidth: '148rpx',
  placeholder: '请输入',
  type: 'text',
  variant: 'outlined',
  password: false,
  clearable: false,
  clearTrigger: 'always',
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
  input: [value: string];
  clear: [];
  focus: [event: unknown];
  blur: [event: unknown];
  confirm: [value: string];
}>();

const innerValue = useVModel<string>(
  () => (props.modelValue === undefined ? undefined : String(props.modelValue)),
  String(props.defaultValue),
  (value) => {
    emit('update:modelValue', value);
    emit('change', value);
    emit('input', value);
  }
);
const { inputMounted, actionTouching, onActionTouchStart, endActionTouch, clearNativeValue } =
  useNativeInputActions(innerValue);
const {
  focused,
  onTouchStart: onControlTouchStart,
  onNativeFocus,
  onNativeBlur,
} = useOptimisticFocus({
  fallbackDelay: 800,
  disabled: () => props.disabled || props.readonly,
});
const showClear = computed(
  () =>
    props.clearable &&
    !props.disabled &&
    !props.readonly &&
    innerValue.value.length > 0 &&
    (props.clearTrigger !== 'focus' || focused.value || actionTouching.value)
);
const passwordVisible = ref(false);

const nativeType = computed(() => (props.password ? 'text' : props.type));
const labelStyle = computed(() => (props.labelWidth ? `width: ${addUnit(props.labelWidth)};` : ''));
const mergedStyle = computed(() => styleToString(props.customStyle));

function onInput(event: unknown) {
  const detail = (event as { detail?: { value?: string } })?.detail;
  const val = detail?.value ?? '';
  innerValue.value = val;
}

function onFieldTouchStart() {
  // 保留触摸冒泡供小程序合成 tap，同时跳过操作按钮的乐观聚焦。
  if (!actionTouching.value) onControlTouchStart();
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
  emit('confirm', detail?.value ?? innerValue.value);
}

function onPasswordToggle() {
  endActionTouch();
  if (props.disabled || props.readonly) return;
  passwordVisible.value = !passwordVisible.value;
}

function onClear() {
  if (props.disabled || props.readonly) return;
  void clearNativeValue();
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
    justify-content: center;
    position: relative;
    z-index: 2;
    width: 48rpx;
    height: 48rpx;
    flex-shrink: 0;
  }

  &__action--clear::before {
    content: '';
    width: 30rpx;
    height: 30rpx;
    border-radius: 50%;
    color: var(--m-bg-color-container);
    background:
      linear-gradient(45deg, transparent 44%, currentcolor 44% 56%, transparent 56%) center / 14rpx 14rpx no-repeat,
      linear-gradient(-45deg, transparent 44%, currentcolor 44% 56%, transparent 56%) center / 14rpx 14rpx no-repeat,
      var(--m-text-color-placeholder);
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
