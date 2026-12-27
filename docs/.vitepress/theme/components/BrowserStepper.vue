<template>
  <div class="browser-stepper">
    <button :disabled="disabled || modelValue <= min" aria-label="减少数值" @click="set(modelValue - step)">−</button
    ><input
      type="number"
      :aria-label="label"
      :value="modelValue"
      :disabled="disabled || disableInput"
      :min="min"
      :max="max"
      :step="step"
      @change="set(Number(($event.target as HTMLInputElement).value))"
    /><button :disabled="disabled || modelValue >= max" aria-label="增加数值" @click="set(modelValue + step)">+</button>
  </div>
</template>
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    disableInput?: boolean;
    label?: string;
  }>(),
  { min: 0, max: 999, step: 1, label: '步进数值' }
);
const emit = defineEmits<{ 'update:modelValue': [value: number] }>();
function set(value: number) {
  if (props.disabled) return;
  emit(
    'update:modelValue',
    Math.min(props.max, Math.max(props.min, Math.round((Number.isFinite(value) ? value : props.min) * 1000) / 1000))
  );
}
</script>
<style scoped lang="scss">
.browser-stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
button {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 6px;
  background: var(--m-bg-color-secondarycontainer);
  color: var(--m-text-color-primary);
  cursor: pointer;
}
input {
  width: 50px;
  min-width: 0;
  height: 28px;
  border: 0;
  border-radius: 6px;
  background: var(--m-bg-color-page);
  color: var(--m-text-color-primary);
  text-align: center;
  appearance: textfield;
  font-size: 12px;
}
input::-webkit-inner-spin-button {
  appearance: none;
}
</style>
