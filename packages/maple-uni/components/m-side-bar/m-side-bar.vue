<template>
  <scroll-view :class="['m-side-bar', customClass]" :style="mergedStyle" :scroll-y="true">
    <slot />
  </scroll-view>
</template>

<script lang="ts">
export default {
  name: 'MSideBar',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, provide, ref } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';
import { M_SIDE_BAR_KEY, type MSideBarValue } from './types';

export interface MSideBarProps {
  modelValue?: MSideBarValue;
  width?: string | number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSideBarProps>(), {
  modelValue: 0,
  width: '180rpx',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: MSideBarValue];
  change: [value: MSideBarValue];
}>();

const values = ref<MSideBarValue[]>([]);

function registerItem(val: MSideBarValue) {
  if (!values.value.includes(val)) {
    values.value.push(val);
  }
}

function unregisterItem(val: MSideBarValue) {
  values.value = values.value.filter((v) => v !== val);
}

function selectValue(value: MSideBarValue) {
  if (value === props.modelValue) return;
  emit('update:modelValue', value);
  emit('change', value);
}

provide(M_SIDE_BAR_KEY, {
  modelValue: computed(() => props.modelValue),
  values: computed(() => values.value),
  registerItem,
  unregisterItem,
  selectValue,
});

const mergedStyle = computed(() => {
  const w = props.width ? `width: ${addUnit(props.width)};` : '';
  const extra = styleToString(props.customStyle);
  return `${w} ${extra}`.trim();
});
</script>

<style lang="scss">
.m-side-bar {
  height: 100%;
  background-color: var(--m-bg-color-secondarycontainer);
  flex-shrink: 0;
}
</style>
