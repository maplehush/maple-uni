<template>
  <view
    :class="['m-code-input', `m-code-input--${variant}`, { 'm-code-input--disabled': disabled }, customClass]"
    :style="mergedStyle"
    @click="onBoxTap"
  >
    <input
      v-if="useSystemKeyboard"
      class="m-code-input__hidden"
      :type="inputType"
      :value="modelValue"
      :maxlength="length"
      :focus="isFocused"
      :disabled="disabled"
      @input="onNativeInput"
      @focus="onNativeFocus"
      @blur="onNativeBlur"
    />

    <view class="m-code-input__cells" :style="{ gap: `${gutter}rpx` }">
      <view
        v-for="idx in length"
        :key="idx"
        :class="[
          'm-code-input__cell',
          {
            'm-code-input__cell--active': isFocused && activeIndex === idx - 1,
            'm-code-input__cell--filled': chars[idx - 1] !== undefined,
            'm-code-input__cell--error': status === 'error',
          },
        ]"
      >
        <template v-if="chars[idx - 1] !== undefined">
          <view v-if="mask === true" class="m-code-input__dot" />
          <text v-else-if="typeof mask === 'string' && mask" class="m-code-input__char">{{ mask }}</text>
          <text v-else class="m-code-input__char">{{ chars[idx - 1] }}</text>
        </template>
        <view v-else-if="isFocused && activeIndex === idx - 1" class="m-code-input__cursor" />
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCodeInput',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref } from 'vue';
import { styleToString } from '../../common/utils/unit';

export interface MCodeInputProps {
  modelValue?: string;
  length?: number;
  variant?: 'outlined' | 'filled' | 'underline';
  inputType?: 'number' | 'text';
  mask?: boolean | string;
  status?: 'default' | 'error';
  disabled?: boolean;
  gutter?: number;
  useSystemKeyboard?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCodeInputProps>(), {
  modelValue: '',
  length: 6,
  variant: 'outlined',
  inputType: 'number',
  mask: false,
  status: 'default',
  disabled: false,
  gutter: 16,
  useSystemKeyboard: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  complete: [value: string];
  focus: [];
  blur: [];
}>();

const isFocused = ref(false);
const chars = computed(() =>
  String(props.modelValue || '')
    .slice(0, props.length)
    .split('')
);
const activeIndex = computed(() => Math.min(chars.value.length, props.length - 1));
const mergedStyle = computed(() => styleToString(props.customStyle));

function onBoxTap() {
  if (props.disabled) return;
  isFocused.value = true;
  emit('focus');
}

function onNativeInput(event: unknown) {
  const raw = (event as { detail?: { value?: string } })?.detail?.value ?? '';
  const val = raw.slice(0, props.length);
  emit('update:modelValue', val);
  emit('change', val);
  if (val.length === props.length) {
    emit('complete', val);
  }
}

function onNativeFocus() {
  isFocused.value = true;
  emit('focus');
}

function onNativeBlur() {
  isFocused.value = false;
  emit('blur');
}
</script>

<style lang="scss">
@keyframes m-code-blink {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }
}

.m-code-input {
  position: relative;
  width: 100%;

  &--disabled {
    opacity: 0.5;
  }

  &__hidden {
    position: fixed;
    left: -9999rpx;
    top: 0;
    width: 1rpx;
    height: 1rpx;
    opacity: 0;
    caret-color: transparent;
  }

  &__cells {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  &__cell {
    flex: 1;
    min-width: 0;
    height: 92rpx;
    border-radius: var(--m-radius-default);
    border: 2rpx solid var(--m-border-level-2-color);
    background-color: var(--m-bg-color-container);
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    transition:
      border-color var(--m-duration-fast, 160ms) ease,
      box-shadow var(--m-duration-fast, 160ms) ease;

    &--active {
      border-color: var(--m-primary-color);
      box-shadow: 0 0 0 4rpx rgb(var(--m-primary-rgb) / 14%);
    }

    &--error {
      border-color: var(--m-danger-color);
    }
  }

  &--filled &__cell {
    background-color: var(--m-bg-color-secondarycontainer);
    border-color: transparent;

    &--active {
      background-color: var(--m-bg-color-container);
      border-color: var(--m-primary-color);
    }
  }

  &--underline &__cell {
    border-radius: 0;
    border: none;
    border-bottom: 3rpx solid var(--m-border-level-2-color);
    background-color: transparent;

    &--active {
      border-bottom-color: var(--m-primary-color);
      box-shadow: none;
    }
  }

  &__char {
    font-size: 38rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__dot {
    width: 18rpx;
    height: 18rpx;
    border-radius: 50%;
    background-color: var(--m-text-color-primary);
  }

  &__cursor {
    width: 4rpx;
    height: 40rpx;
    border-radius: 2rpx;
    background-color: var(--m-primary-color);
    animation: m-code-blink 1s infinite;
  }
}
</style>
