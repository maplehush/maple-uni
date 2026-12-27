<template>
  <view
    :class="[
      'm-form-item',
      `m-form-item--${resolvedLayout}`,
      { 'm-form-item--disabled': isDisabled },
      `m-form-item--align-${resolvedAlign}`,
      { 'm-form-item--bordered': bordered, 'm-form-item--error': Boolean(errorText) },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <view v-if="label" class="m-form-item__label" :style="labelStyle">
      <text v-if="isRequired" class="m-form-item__required">*</text>
      <text>{{ label }}</text>
    </view>

    <view class="m-form-item__body">
      <view class="m-form-item__control">
        <slot />
      </view>
      <text v-if="errorText" class="m-form-item__error">{{ errorText }}</text>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MFormItem',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, inject, onBeforeUnmount, onMounted, ref } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';
import { M_FORM_KEY, type MFormLabelAlign, type MFormRule } from '../m-form/types';

export interface MFormItemProps {
  label?: string;
  name?: string;
  required?: boolean;
  labelWidth?: string | number;
  labelAlign?: MFormLabelAlign;
  bordered?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MFormItemProps>(), {
  label: '',
  name: '',
  required: false,
  labelWidth: '',
  labelAlign: undefined,
  bordered: true,
  customClass: '',
  customStyle: '',
});

const form = inject(M_FORM_KEY, null);
const errorText = ref('');
let validateSeq = 0;
const resolvedLayout = computed(() => form?.layout.value || 'vertical');
const isDisabled = computed(() => Boolean(form?.disabled.value));

const fieldRules = computed<MFormRule[]>(() => {
  if (!form || !props.name) return [];
  return form.rules.value[props.name] || [];
});

const isRequired = computed(() => props.required || fieldRules.value.some((r) => r.required));
const resolvedAlign = computed<MFormLabelAlign>(() =>
  resolvedLayout.value === 'vertical' ? 'top' : props.labelAlign || form?.labelAlign.value || 'left'
);
const resolvedWidth = computed(() => addUnit(props.labelWidth) || form?.labelWidth.value || '160rpx');

const labelStyle = computed(() => {
  if (resolvedLayout.value === 'vertical' || resolvedAlign.value === 'top') return '';
  return `width: ${resolvedWidth.value};`;
});

const mergedStyle = computed(() => styleToString(props.customStyle));

function isEmptyValue(val: unknown): boolean {
  if (val === undefined || val === null) return true;
  if (typeof val === 'string') return val.trim().length === 0;
  if (Array.isArray(val)) return val.length === 0;
  return false;
}

async function runValidate(): Promise<string> {
  if (!form || !props.name) return '';
  const seq = ++validateSeq;
  const setError = (message: string): string => {
    if (seq !== validateSeq) return '';
    errorText.value = message;
    return message;
  };
  const value = form.model.value[props.name];
  const rules = fieldRules.value;

  for (const rule of rules) {
    if (rule.required && isEmptyValue(value)) {
      return setError(rule.message || `请填写${props.label || props.name}`);
    }
    if (!isEmptyValue(value)) {
      const strVal = String(value);
      if (rule.min !== undefined && strVal.length < rule.min) {
        return setError(rule.message || `长度不能少于 ${rule.min} 位`);
      }
      if (rule.max !== undefined && strVal.length > rule.max) {
        return setError(rule.message || `长度不能超过 ${rule.max} 位`);
      }
      if (rule.pattern && !rule.pattern.test(strVal)) {
        return setError(rule.message || '格式不正确');
      }
    }
    if (rule.validator) {
      const res = await rule.validator(value);
      if (res === false) {
        return setError(rule.message || '校验未通过');
      }
      if (typeof res === 'string' && res.length > 0) {
        return setError(res);
      }
    }
  }

  return setError('');
}

function clearValidate() {
  validateSeq += 1;
  errorText.value = '';
}

onMounted(() => {
  if (form && props.name) {
    form.registerField({
      name: props.name,
      validate: runValidate,
      clearValidate,
    });
  }
});

onBeforeUnmount(() => {
  validateSeq += 1;
  if (form && props.name) {
    form.unregisterField(props.name);
  }
});
</script>

<style lang="scss">
.m-form-item {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 20rpx;
  padding: 24rpx 0;
  box-sizing: border-box;

  &--vertical {
    flex-direction: column;
    gap: 14rpx;
  }

  &--horizontal {
    flex-direction: row;
    align-items: center;
  }

  &--disabled {
    opacity: 0.55;
    pointer-events: none;
  }

  &--bordered {
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &:last-child {
    border-bottom: none;
  }

  &--align-top {
    flex-direction: column;
    gap: 14rpx;
  }

  &__label {
    flex-shrink: 0;
    min-height: 60rpx;
    display: inline-flex;
    align-items: center;
    gap: 6rpx;
    font-size: var(--m-font-size-base, 28rpx);
    font-weight: 500;
    color: var(--m-text-color-primary);
  }

  &--align-right &__label {
    justify-content: flex-end;
    text-align: right;
  }

  &__required {
    color: var(--m-danger-color);
  }

  &__body {
    flex: 1;
    min-width: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  &__control {
    min-height: 60rpx;
    display: flex;
    align-items: center;
  }

  &__error {
    margin-top: 10rpx;
    font-size: var(--m-font-size-xs, 22rpx);
    color: var(--m-danger-color);
    line-height: 1.3;
  }
}
</style>
