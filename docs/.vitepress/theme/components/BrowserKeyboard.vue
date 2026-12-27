<template>
  <BrowserSheet :show="show" :title="title" confirm-text="完成" @close="emit('close')" @confirm="emit('close')"
    ><output class="keyboard-value">{{
      modelValue ? (mask ? '●'.repeat(modelValue.length) : modelValue) : '等待输入'
    }}</output>
    <div class="browser-keyboard" :class="{ plate: mode === 'plate' }">
      <button v-for="key in keys" :key="key" @click="append(key)">{{ key }}</button><button
        aria-label="退格"
        @click="emit('update:modelValue', modelValue.slice(0, -1))"
      >
        退格
      </button>
    </div></BrowserSheet
  >
</template>
<script setup lang="ts">
import { computed } from 'vue';
import BrowserSheet from './BrowserSheet.vue';
const props = withDefaults(
  defineProps<{
    show: boolean;
    title: string;
    modelValue: string;
    mode?: 'number' | 'idcard' | 'plate';
    maxlength?: number;
    mask?: boolean;
  }>(),
  { mode: 'number', maxlength: 18 }
);
const emit = defineEmits<{ 'update:modelValue': [value: string]; close: [] }>();
const keys = computed(() =>
  props.mode === 'plate'
    ? props.modelValue.length === 0
      ? ['京', '沪', '粤', '浙', '苏', '川', '渝', '鲁', '津', '闽']
      : Array.from('ABCDEFGHJKLMNPQRSTUVWXYZ0123456789')
    : props.mode === 'idcard'
      ? Array.from('1234567890X')
      : Array.from('1234567890')
);
function append(key: string) {
  emit('update:modelValue', (props.modelValue + key).slice(0, props.maxlength));
}
</script>
<style scoped lang="scss">
.keyboard-value {
  display: block;
  min-height: 34px;
  padding: 8px;
  margin-bottom: 12px;
  background: var(--m-bg-color-page);
  border-radius: 6px;
  color: var(--m-text-color-primary);
  overflow-wrap: anywhere;
  font-size: 14px;
}
.browser-keyboard {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
}
.browser-keyboard.plate {
  grid-template-columns: repeat(6, minmax(0, 1fr));
}
button {
  min-height: 38px;
  padding: 4px 2px;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 6px;
  background: var(--m-bg-color-page);
  color: var(--m-text-color-primary);
  cursor: pointer;
  font-size: 14px;
}
</style>
