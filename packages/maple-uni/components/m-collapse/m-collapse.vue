<template>
  <view :class="['m-collapse', { 'm-collapse--bordered': bordered }, customClass]" :style="mergedStyle">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCollapse',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, provide } from 'vue';
import { styleToString } from '../../common/utils/unit';
import { M_COLLAPSE_KEY, type MCollapseModelValue, type MCollapseValue } from './types';

export interface MCollapseProps {
  modelValue?: MCollapseModelValue;
  accordion?: boolean;
  bordered?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCollapseProps>(), {
  modelValue: () => [],
  accordion: false,
  bordered: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: MCollapseModelValue];
  change: [value: MCollapseModelValue];
}>();

const activeNames = computed<MCollapseValue[]>(() => {
  if (Array.isArray(props.modelValue)) return props.modelValue;
  return props.modelValue !== '' && props.modelValue !== undefined ? [props.modelValue] : [];
});

function toggleItem(name: MCollapseValue) {
  if (props.accordion) {
    const next: MCollapseValue = activeNames.value.includes(name) ? '' : name;
    emit('update:modelValue', next);
    emit('change', next);
    return;
  }
  const list = [...activeNames.value];
  const idx = list.indexOf(name);
  if (idx > -1) {
    list.splice(idx, 1);
  } else {
    list.push(name);
  }
  emit('update:modelValue', list);
  emit('change', list);
}

provide(M_COLLAPSE_KEY, {
  activeNames,
  toggleItem,
});

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-collapse {
  width: 100%;
  border-radius: 20rpx;
  background-color: var(--m-bg-color-container);
  overflow: hidden;

  &--bordered {
    border: 2rpx solid var(--m-border-level-1-color);
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
