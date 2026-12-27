<template>
  <view :class="['m-search', customClass]" :style="mergedStyle">
    <view
      :class="['m-search__box', `m-search__box--${shape}`, { 'm-search__box--focused': focused }]"
      @touchstart="onFieldTouchStart"
    >
      <m-icon name="search" size="32rpx" color="var(--m-text-color-placeholder)" />
      <input
        v-if="inputMounted"
        class="m-search__input"
        :value="innerValue"
        :placeholder="placeholder"
        :disabled="disabled"
        confirm-type="search"
        :cursor-color="cursorColor"
        placeholder-class="m-search__placeholder"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
        @confirm="onConfirm"
      />
      <view
        v-if="clearable && !disabled && hasValue"
        class="m-search__clear"
        data-eventsync="true"
        aria-label="清除搜索内容"
        @touchstart="onActionTouchStart"
        @tap.stop="onClear"
      >
      </view>
    </view>

    <view
      :class="['m-search__action-wrap', { 'm-search__action-wrap--visible': showAction }]"
      @touchstart="onActionTouchStart"
      @click.stop="onActionClick"
    >
      <text class="m-search__action-text">{{ action }}</text>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSearch',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { useNativeInputActions } from '../../common/composables/useNativeInputActions';
import { useOptimisticFocus } from '../../common/composables/useOptimisticFocus';
import { useVModel } from '../../common/composables/useVModel';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';

export interface MSearchProps {
  modelValue?: string;
  defaultValue?: string;
  placeholder?: string;
  shape?: 'square' | 'round';
  action?: string;
  clearOnCancel?: boolean;
  actionTrigger?: 'input' | 'focus' | 'always' | 'never';
  clearable?: boolean;
  disabled?: boolean;
  cursorColor?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSearchProps>(), {
  modelValue: undefined,
  defaultValue: '',
  placeholder: '请输入搜索关键词',
  shape: 'round',
  action: '',
  clearOnCancel: false,
  actionTrigger: 'input',
  clearable: true,
  disabled: false,
  cursorColor: '#1677ff',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  submit: [value: string];
  clear: [];
  'action-click': [];
  cancel: [];
  focus: [event: unknown];
  blur: [event: unknown];
}>();

const innerValue = useVModel(
  () => props.modelValue,
  props.defaultValue,
  (value) => {
    emit('update:modelValue', value);
    emit('change', value);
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
  disabled: () => props.disabled,
});
const hasValue = computed(() => innerValue.value.length > 0);
const showAction = computed(() => {
  if (!props.action || props.actionTrigger === 'never') return false;
  if (props.actionTrigger === 'always') return true;
  if (props.actionTrigger === 'focus') return focused.value || actionTouching.value || hasValue.value;
  return hasValue.value;
});

const mergedStyle = computed(() => styleToString(props.customStyle));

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

function onInput(event: unknown) {
  const detail = (event as { detail?: { value?: string } })?.detail;
  const val = detail?.value ?? '';
  innerValue.value = val;
}

function onConfirm() {
  emit('submit', innerValue.value);
}

function onClear() {
  if (props.disabled) return;
  void clearNativeValue();
  emit('clear');
}

function onActionClick() {
  if (props.disabled || !showAction.value) return;
  endActionTouch();
  if (props.clearOnCancel) {
    onClear();
    emit('cancel');
  }
  emit('action-click');
}
</script>

<style lang="scss">
.m-search {
  display: flex;
  align-items: center;
  width: 100%;
  box-sizing: border-box;

  &__box {
    flex: 1;
    min-width: 0;
    height: 74rpx;
    padding: 0 24rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 14rpx;
    background-color: var(--m-bg-color-secondarycontainer);
    border: 2rpx solid transparent;
    transition:
      border-color 0.12s ease,
      box-shadow 0.12s ease;

    &--square {
      border-radius: var(--m-radius-default);
    }

    &--round {
      border-radius: var(--m-radius-round);
    }

    &--focused {
      border-color: var(--m-primary-color);
      box-shadow: 0 0 0 4rpx rgb(var(--m-primary-rgb) / 14%);
      background-color: var(--m-bg-color-container);
    }
  }

  &__input {
    flex: 1;
    min-width: 0;
    height: 100%;
    font-size: var(--m-font-size-base, 28rpx);
    color: var(--m-text-color-primary);
  }

  &__placeholder {
    color: var(--m-text-color-placeholder);
  }

  &__clear {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 2;
    width: 48rpx;
    height: 48rpx;
    flex-shrink: 0;
  }

  &__clear::before {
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

  &__action-wrap {
    max-width: 0;
    margin-left: 0;
    opacity: 0;
    overflow: hidden;
    flex-shrink: 0;
    transform: translate3d(24rpx, 0, 0);
    pointer-events: none;
    transition:
      max-width 240ms cubic-bezier(0.22, 1, 0.36, 1),
      margin-left 240ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 240ms ease,
      transform 240ms cubic-bezier(0.22, 1, 0.36, 1);

    &--visible {
      max-width: 40%;
      margin-left: 20rpx;
      opacity: 1;
      transform: translate3d(0, 0, 0);
      pointer-events: auto;
    }
  }

  &__action-text {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 28rpx;
    font-weight: 500;
    color: var(--m-primary-color);
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
