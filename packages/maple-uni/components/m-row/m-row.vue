<template>
  <view :class="['m-row', `m-row--justify-${justify}`, `m-row--align-${align}`, customClass]" :style="rowStyle">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MRow',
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
import { M_ROW_KEY } from './types';

export interface MRowProps {
  gutter?: number;
  justify?: 'start' | 'end' | 'center' | 'space-between' | 'space-around';
  align?: 'top' | 'center' | 'bottom';
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MRowProps>(), {
  gutter: 0,
  justify: 'start',
  align: 'top',
  customClass: '',
  customStyle: '',
});

provide(M_ROW_KEY, {
  gutter: computed(() => props.gutter),
});

const rowStyle = computed(() => {
  const half = props.gutter > 0 ? props.gutter / 2 : 0;
  const margin = half > 0 ? `margin-left: -${half}rpx; margin-right: -${half}rpx;` : '';
  const extra = styleToString(props.customStyle);
  return `${margin} ${extra}`.trim();
});
</script>

<style lang="scss">
.m-row {
  display: flex;
  flex-wrap: wrap;
  box-sizing: border-box;

  &--justify-start {
    justify-content: flex-start;
  }

  &--justify-end {
    justify-content: flex-end;
  }

  &--justify-center {
    justify-content: center;
  }

  &--justify-space-between {
    justify-content: space-between;
  }

  &--justify-space-around {
    justify-content: space-around;
  }

  &--align-top {
    align-items: flex-start;
  }

  &--align-center {
    align-items: center;
  }

  &--align-bottom {
    align-items: flex-end;
  }
}
</style>
