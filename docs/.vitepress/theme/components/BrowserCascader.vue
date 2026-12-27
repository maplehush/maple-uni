<template>
  <BrowserSheet :show="show" :title="title" :show-confirm="false" @close="emit('close')"
    ><div class="cascader-path" :class="theme">
      <button v-for="(_, i) in path.length + 1" :key="i" :aria-pressed="level === i" @click="level = i">
        {{ path[i]?.label || '请选择' }}
      </button>
    </div>
    <div class="cascader-options">
      <button v-for="option in current" :key="option.value" @click="pick(option)">
        {{ option.label }}<span>{{ option.children?.length ? '›' : '选择' }}</span>
      </button>
    </div></BrowserSheet
  >
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import BrowserSheet from './BrowserSheet.vue';
import type { MCascaderOption } from '../../../../packages/maple-uni/components/m-cascader/types';
const props = defineProps<{ show: boolean; title: string; theme: 'tab' | 'step'; options: MCascaderOption[] }>();
const emit = defineEmits<{ close: []; finish: [values: Array<string | number>, labels: string[]] }>();
const path = ref<MCascaderOption[]>([]),
  level = ref(0);
watch(
  () => props.show,
  (open) => {
    if (open) {
      path.value = [];
      level.value = 0;
    }
  }
);
const current = computed(() => {
  let options = props.options;
  for (let i = 0; i < level.value; i++) options = path.value[i]?.children || [];
  return options;
});
function pick(option: MCascaderOption) {
  path.value = [...path.value.slice(0, level.value), option];
  if (option.children?.length) level.value = path.value.length;
  else
    emit(
      'finish',
      path.value.map((o) => o.value),
      path.value.map((o) => o.label)
    );
}
</script>
<style scoped lang="scss">
.cascader-path {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}
.cascader-path.step {
  flex-direction: column;
  align-items: flex-start;
}
.cascader-path button {
  border: 0;
  border-bottom: 2px solid transparent;
  padding: 8px 4px;
  background: transparent;
  color: var(--m-text-color-secondary);
  font-size: 12px;
  cursor: pointer;
}
.cascader-path button[aria-pressed='true'] {
  border-color: var(--m-primary-color);
  color: var(--m-primary-color);
}
.cascader-options {
  max-height: 230px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.cascader-options button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 14px 8px;
  border: 0;
  border-bottom: 1px solid var(--m-border-level-1-color);
  background: transparent;
  color: var(--m-text-color-primary);
  cursor: pointer;
  font-size: 13px;
}
.cascader-options span {
  color: var(--m-primary-color);
}
</style>
