<template>
  <BrowserSheet :show="show" :title="title" @close="emit('close')" @confirm="confirm"
    ><div class="browser-picker-columns">
      <div v-for="(column, c) in columns" :key="c" role="listbox" :aria-label="`选择第 ${c + 1} 列`">
        <button
          v-for="option in column"
          :key="option.value"
          role="option"
          :aria-selected="draft[c] === option.value"
          @click="draft[c] = option.value"
        >
          {{ option.label }}
        </button>
      </div>
    </div></BrowserSheet
  >
</template>
<script setup lang="ts">
import { ref, watch } from 'vue';
import BrowserSheet from './BrowserSheet.vue';
import type { MPickerOption } from '../../../../packages/maple-uni/components/m-picker/types';
const props = defineProps<{
  show: boolean;
  title: string;
  modelValue: Array<string | number>;
  columns: MPickerOption[][];
}>();
const emit = defineEmits<{ close: []; confirm: [values: Array<string | number>, labels: string[]] }>();
const draft = ref<Array<string | number>>([]);
watch(
  () => props.show,
  (open) => {
    if (open)
      draft.value = props.columns.map(
        (col, i) => col.find((o) => o.value === props.modelValue[i])?.value ?? col[0]?.value ?? ''
      );
  }
);
function confirm() {
  emit(
    'confirm',
    draft.value,
    props.columns.map((col, i) => col.find((o) => o.value === draft.value[i])?.label || '')
  );
}
</script>
<style scoped lang="scss">
.browser-picker-columns {
  display: flex;
  gap: 8px;
}
.browser-picker-columns > div {
  flex: 1;
  min-width: 0;
  max-height: 220px;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--m-bg-color-page);
  border-radius: 8px;
}
.browser-picker-columns button {
  display: block;
  width: 100%;
  padding: 12px 4px;
  border: 0;
  background: transparent;
  color: var(--m-text-color-primary);
  font-size: 13px;
  cursor: pointer;
}
.browser-picker-columns button[aria-selected='true'] {
  background: var(--m-primary-color-light);
  color: var(--m-primary-color);
  font-weight: bold;
}
</style>
