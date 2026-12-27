<template>
  <div class="browser-slider">
    <div class="browser-slider__track">
      <span
        v-if="tooltip !== 'never'"
        class="slider-tooltip"
        :class="{ visible: tooltip === 'always' || active }"
        :style="{ left: `${percent}%` }"
        >{{ modelValue }}</span
      ><input
        type="range"
        :aria-label="label"
        :min="min"
        :max="max"
        :step="step"
        :value="modelValue"
        :disabled="disabled"
        @input="emit('update:modelValue', Number(($event.target as HTMLInputElement).value))"
        @pointerdown="active = true"
        @pointerup="active = false"
        @pointercancel="active = false"
        @focus="active = true"
        @blur="active = false"
      />
    </div>
    <output>{{ modelValue }}</output>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
const props = withDefaults(
  defineProps<{
    modelValue: number;
    label: string;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    tooltip?: 'always' | 'dragging' | 'never';
  }>(),
  { min: 0, max: 100, step: 1, tooltip: 'dragging' }
);
const emit = defineEmits<{ 'update:modelValue': [value: number] }>();
const active = ref(false);
const percent = computed(() => (100 * (props.modelValue - props.min)) / Math.max(1, props.max - props.min));
</script>
<style scoped lang="scss">
.browser-slider {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 26px 4px 8px;
}
.browser-slider__track {
  position: relative;
  flex: 1;
  min-width: 0;
  height: 24px;
}
input {
  display: block;
  margin: 0;
  width: 100%;
  height: 24px;
  accent-color: var(--m-primary-color);
  cursor: pointer;
}
output {
  min-width: 25px;
  font-size: 11px;
  color: var(--m-text-color-secondary);
}
.slider-tooltip {
  position: absolute;
  bottom: calc(100% + 6px);
  transform: translateX(-50%);
  padding: 4px 7px;
  border-radius: 5px;
  background: #18181b;
  color: white;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
  font-size: 11px;
}
.slider-tooltip.visible {
  opacity: 1;
}
.slider-tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 4px solid transparent;
  border-top-color: #18181b;
}
</style>
