<template>
  <view :class="['m-form', customClass]" :style="mergedStyle">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MForm',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, provide } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';
import {
  M_FORM_KEY,
  type MFormExpose,
  type MFormLayout,
  type MFormFieldInstance,
  type MFormLabelAlign,
  type MFormRules,
} from './types';

export interface MFormProps {
  layout?: MFormLayout;
  disabled?: boolean;
  model?: Record<string, unknown>;
  rules?: MFormRules;
  labelWidth?: string | number;
  labelAlign?: MFormLabelAlign;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MFormProps>(), {
  layout: 'vertical',
  disabled: false,
  model: () => ({}),
  rules: () => ({}),
  labelWidth: '160rpx',
  labelAlign: 'left',
  customClass: '',
  customStyle: '',
});

const fields = new Map<string, MFormFieldInstance>();
const initialValues = new Map<string, unknown>();

function cloneValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(cloneValue);
  if (value instanceof Date) return new Date(value.getTime());
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, cloneValue(item)]));
  }
  return value;
}

function resetFields(names?: string[]) {
  const model = props.model;
  const targets = names?.length ? names : Array.from(fields.keys());
  targets.forEach((name) => {
    if (initialValues.has(name)) model[name] = cloneValue(initialValues.get(name));
  });
  clearValidate(targets);
}

function registerField(field: MFormFieldInstance) {
  if (field.name) {
    if (!initialValues.has(field.name)) initialValues.set(field.name, cloneValue(props.model[field.name]));
    fields.set(field.name, field);
  }
}

function unregisterField(name: string) {
  if (name) {
    fields.delete(name);
  }
}

async function validate(): Promise<{ valid: boolean; errors: Record<string, string> }> {
  const errors: Record<string, string> = {};
  const tasks = Array.from(fields.values()).map(async (field) => {
    const msg = await field.validate();
    if (msg) {
      errors[field.name] = msg;
    }
  });
  await Promise.all(tasks);
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function clearValidate(names?: string[]) {
  if (!names || names.length === 0) {
    fields.forEach((f) => f.clearValidate());
    return;
  }
  names.forEach((n) => fields.get(n)?.clearValidate());
}

provide(M_FORM_KEY, {
  layout: computed(() => props.layout),
  disabled: computed(() => props.disabled),
  clearValidate,
  model: computed(() => props.model),
  rules: computed(() => props.rules),
  labelWidth: computed(() => addUnit(props.labelWidth) || '160rpx'),
  labelAlign: computed(() => props.labelAlign),
  registerField,
  unregisterField,
});

defineExpose<MFormExpose>({
  resetFields,
  validate,
  clearValidate,
});

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-form {
  width: 100%;
  display: flex;
  flex-direction: column;
}
</style>
