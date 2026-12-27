<template>
  <view :class="['m-grid', { 'm-grid--bordered': bordered && gutter === 0 }, customClass]" :style="gridStyle">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MGrid',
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
import { M_GRID_KEY } from './types';

export interface MGridProps {
  column?: number;
  gutter?: number;
  bordered?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MGridProps>(), {
  column: 4,
  gutter: 0,
  bordered: true,
  customClass: '',
  customStyle: '',
});

provide(M_GRID_KEY, {
  column: computed(() => Math.max(1, props.column)),
  bordered: computed(() => props.bordered),
  gutter: computed(() => props.gutter),
});

const gridStyle = computed(() => {
  const gap = props.gutter > 0 ? `gap: ${props.gutter}rpx;` : '';
  const cols = `grid-template-columns: repeat(${Math.max(1, props.column)}, minmax(0, 1fr));`;
  const extra = styleToString(props.customStyle);
  return `${cols} ${gap} ${extra}`.trim();
});
</script>

<style lang="scss">
.m-grid {
  display: grid;
  width: 100%;
  box-sizing: border-box;

  &--bordered {
    border-top: 1rpx solid var(--m-border-level-1-color);
    border-left: 1rpx solid var(--m-border-level-1-color);
  }
}
</style>
