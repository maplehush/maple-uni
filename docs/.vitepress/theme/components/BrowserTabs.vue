<template>
  <div class="browser-tabs" :class="[variant, { scrollable }]" ref="root">
    <div ref="track" class="browser-tabs__track" role="tablist" :aria-label="label">
      <button
        v-for="option in options"
        :key="option.value"
        role="tab"
        :aria-selected="modelValue === option.value"
        :disabled="option.disabled"
        :class="{ active: modelValue === option.value }"
        @click="select(option.value)"
      >
        {{ option.label }}
      </button>
    </div>
    <p class="demo-panel" role="tabpanel">当前面板：{{ options.find((o) => o.value === modelValue)?.label }}</p>
  </div>
</template>
<script setup lang="ts">
import { nextTick, ref } from 'vue';
defineProps<{
  label: string;
  modelValue: string | number;
  options: { label: string; value: string | number; disabled?: boolean }[];
  variant?: 'line' | 'pill';
  scrollable?: boolean;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>();
const root = ref<HTMLElement>(),
  track = ref<HTMLElement>();
async function select(value: string | number) {
  emit('update:modelValue', value);
  await nextTick();
  center();
}
function center() {
  const selected = root.value?.querySelector<HTMLElement>('[aria-selected="true"]');
  if (selected && track.value)
    track.value.scrollTo({
      left: selected.offsetLeft - (track.value.clientWidth - selected.offsetWidth) / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
}
</script>
<style scoped lang="scss">
.browser-tabs__track {
  position: relative;
  display: flex;
  overflow-x: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
  border-bottom: 1px solid var(--m-border-level-1-color);
}
.browser-tabs button {
  flex: 1;
  position: relative;
  min-width: 0;
  padding: 12px 8px;
  background: transparent;
  border: 0;
  color: var(--m-text-color-secondary);
  white-space: nowrap;
  cursor: pointer;
}
.browser-tabs button.active {
  color: var(--m-primary-color);
  font-weight: 700;
}
.browser-tabs:not(.pill) button.active::after {
  content: '';
  position: absolute;
  left: 35%;
  right: 35%;
  bottom: 0;
  height: 3px;
  border-radius: 4px;
  background: var(--m-primary-color);
}
.browser-tabs.scrollable button {
  flex: none;
  min-width: 76px;
}
.browser-tabs.pill .browser-tabs__track {
  gap: 8px;
  border: 0;
}
.browser-tabs.pill button {
  border-radius: 99px;
  background: var(--m-bg-color-secondarycontainer);
}
.browser-tabs.pill button.active {
  background: var(--m-primary-color);
  color: white;
}
</style>
