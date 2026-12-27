<template>
  <view :class="['m-search', customClass]" :style="mergedStyle">
    <view
      :class="['m-search__box', `m-search__box--${shape}`, { 'm-search__box--focused': focused }]"
      @touchstart="onControlTouchStart"
    >
      <m-icon name="search" size="32rpx" color="var(--m-text-color-placeholder)" />
      <input
        class="m-search__input"
        :value="modelValue"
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
        v-if="clearable && !disabled && modelValue.length > 0"
        class="m-search__clear"
        @touchstart.stop
        @click.stop="onClear"
      >
        <m-icon name="circle-x" size="30rpx" color="var(--m-text-color-placeholder)" />
      </view>
    </view>

    <view v-if="showAction" class="m-search__action" @touchstart.stop @click="onActionClick">
      {{ action }}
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
import { useOptimisticFocus } from '../../common/composables/useOptimisticFocus';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';

export interface MSearchProps {
  modelValue?: string;
  placeholder?: string;
  shape?: 'square' | 'round';
  action?: string;
  actionTrigger?: 'always' | 'input';
  clearable?: boolean;
  disabled?: boolean;
  cursorColor?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSearchProps>(), {
  modelValue: '',
  placeholder: '请输入搜索关键词',
  shape: 'round',
  action: '',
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
  focus: [event: unknown];
  blur: [event: unknown];
}>();

const {
  focused,
  onTouchStart: onControlTouchStart,
  onNativeFocus,
  onNativeBlur,
} = useOptimisticFocus({
  disabled: () => props.disabled,
});
const showAction = computed(() => {
  if (!props.action) return false;
  if (props.actionTrigger === 'always') return true;
  return focused.value || props.modelValue.length > 0;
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

function onConfirm() {
  emit('submit', props.modelValue);
}

function onClear() {
  if (props.disabled) return;
  emit('update:modelValue', '');
  emit('change', '');
  emit('clear');
}

function onActionClick() {
  if (props.disabled) return;
  emit('action-click');
}
</script>

<style lang="scss">
.m-search {
  display: flex;
  align-items: center;
  gap: 20rpx;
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
    padding: 6rpx;
    flex-shrink: 0;
  }

  &__action {
    flex-shrink: 0;
    font-size: var(--m-font-size-base, 28rpx);
    font-weight: 500;
    color: var(--m-primary-color);
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
