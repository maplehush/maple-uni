<template>
  <div
    class="browser-field"
    :class="[variant, { disabled, invalid: !!error }]"
    :style="{ borderRadius: round ? '99px' : undefined }"
  >
    <span v-if="search" class="field-search" aria-hidden="true">⌕</span
    ><textarea
      v-if="multiline"
      ref="textarea"
      :aria-label="label"
      :value="modelValue"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :disabled="disabled"
      :readonly="readonly"
      :style="{ height: autoHeight ? `${autoPixels}px` : '80px' }"
      @input="onInput"
    /><input
      v-else
      :aria-label="label"
      :value="modelValue"
      :placeholder="placeholder"
      :type="password && !visible ? 'password' : 'text'"
      :maxlength="maxlength"
      :disabled="disabled"
      :readonly="readonly"
      @input="onInput"
      @keydown.enter="emit('submit', String(modelValue))"
    /><button
      v-if="clearable && modelValue && !disabled && !readonly"
      type="button"
      :aria-label="`清空${label}`"
      @click="emit('update:modelValue', '')"
    >
      ×</button
    ><button
      v-if="password"
      type="button"
      :aria-label="visible ? '隐藏密码' : '显示密码'"
      :disabled="disabled"
      @click="visible = !visible"
    >
      {{ visible ? '隐藏' : '显示' }}</button
    ><span v-if="multiline && indicator" class="field-count">{{ String(modelValue).length }} / {{ maxlength }}</span>
  </div>
  <p v-if="error" class="field-error" role="alert">{{ error }}</p>
</template>
<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue';
const props = withDefaults(
  defineProps<{
    modelValue: string | number;
    label: string;
    placeholder?: string;
    variant?: 'outlined' | 'filled' | 'underlined' | 'borderless';
    disabled?: boolean;
    readonly?: boolean;
    clearable?: boolean;
    password?: boolean;
    multiline?: boolean;
    indicator?: boolean;
    autoHeight?: boolean;
    maxlength?: number;
    error?: string;
    round?: boolean;
    search?: boolean;
  }>(),
  { placeholder: '请输入', variant: 'outlined', maxlength: 140 }
);
const emit = defineEmits<{ 'update:modelValue': [value: string]; submit: [value: string] }>();
const visible = ref(false);
const textarea = ref<HTMLTextAreaElement>();
const autoPixels = ref(70);
function resize() {
  if (!props.autoHeight || !textarea.value) return;
  textarea.value.style.height = 'auto';
  autoPixels.value = Math.min(180, Math.max(70, textarea.value.scrollHeight));
  textarea.value.style.height = `${autoPixels.value}px`;
}
watch(
  () => props.modelValue,
  () => nextTick(resize)
);
onMounted(resize);
function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value);
}
</script>
<style scoped lang="scss">
.browser-field {
  display: flex;
  align-items: center;
  position: relative;
  min-width: 0;
  width: 100%;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 8px;
  background: var(--m-bg-color-container);
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}
.browser-field:focus-within {
  border-color: var(--m-primary-color);
  box-shadow: 0 0 0 2px rgb(var(--m-primary-rgb) / 12%);
}
.browser-field input,
.browser-field textarea {
  min-width: 0;
  flex: 1;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-radius: inherit;
  outline: none;
  background: transparent;
  color: var(--m-text-color-primary);
  font: inherit;
  font-size: 13px;
  line-height: 1.5;
}
.browser-field textarea {
  display: block;
  resize: vertical;
  padding-bottom: 28px;
}
.browser-field textarea::placeholder,
.browser-field input::placeholder {
  color: var(--m-text-color-placeholder);
}
.browser-field button {
  flex-shrink: 0;
  margin-right: 8px;
  border: 0;
  background: transparent;
  color: var(--m-text-color-secondary);
  cursor: pointer;
  font-size: 11px;
}
.browser-field.filled {
  background: var(--m-bg-color-secondarycontainer);
  border-color: transparent;
}
.browser-field.underlined {
  border-radius: 0;
  border: 0;
  border-bottom: 1px solid var(--m-border-level-2-color);
}
.browser-field.borderless {
  border-color: transparent;
}
.browser-field.invalid {
  border-color: var(--m-danger-color);
}
.browser-field.disabled {
  opacity: 0.5;
  background: var(--m-bg-color-page);
}
.field-count {
  position: absolute;
  bottom: 5px;
  right: 14px;
  pointer-events: none;
  font-size: 10px;
  color: var(--m-text-color-placeholder);
}
.field-error {
  font-size: 11px;
  color: var(--m-danger-color);
  margin: 6px 0 0;
}
.field-search {
  padding-left: 10px;
  font-size: 23px;
  color: var(--m-text-color-placeholder);
}
</style>
