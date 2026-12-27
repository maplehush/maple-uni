<template>
  <view :class="['m-col', customClass]" :style="colStyle" @click="emit('click', $event)">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCol',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, inject } from 'vue';
import { styleToString } from '../../common/utils/unit';
import { M_ROW_KEY } from '../m-row/types';

export interface MColProps {
  span?: number;
  offset?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MColProps>(), {
  span: 24,
  offset: 0,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
}>();

const row = inject(M_ROW_KEY, null);

const colStyle = computed(() => {
  const parts: string[] = [];
  const clampedSpan = Math.min(24, Math.max(0, props.span));
  const widthPct = (clampedSpan / 24) * 100;
  parts.push(`width: ${widthPct}%;`);
  if (props.offset > 0) {
    const offsetPct = (Math.min(24, props.offset) / 24) * 100;
    parts.push(`margin-left: ${offsetPct}%;`);
  }
  const gutter = row?.gutter.value || 0;
  if (gutter > 0) {
    const half = gutter / 2;
    parts.push(`padding-left: ${half}rpx; padding-right: ${half}rpx;`);
  }
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});
</script>

<style lang="scss">
.m-col {
  box-sizing: border-box;
  min-width: 0;
}
</style>
