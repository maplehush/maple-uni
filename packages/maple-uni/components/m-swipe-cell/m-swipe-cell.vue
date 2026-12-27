<template>
  <view
    :class="['m-swipe-cell', customClass]"
    :style="mergedStyle"
    @touchstart="onTouchStart"
    @touchmove="onTouchMove"
    @touchend="onTouchEnd"
    @touchcancel="onTouchEnd"
  >
    <view class="m-swipe-cell__wrapper" :style="wrapperStyle">
      <view v-if="leftWidth > 0" class="m-swipe-cell__left" :style="{ width: `${leftWidth}px` }" @click.stop="close">
        <slot name="left" />
      </view>

      <view class="m-swipe-cell__content" @click="onContentClick">
        <slot />
      </view>

      <view v-if="rightWidth > 0" class="m-swipe-cell__right" :style="{ width: `${rightWidth}px` }" @click.stop="close">
        <slot name="right" />
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSwipeCell',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref } from 'vue';
import { styleToString } from '../../common/utils/unit';

export interface MSwipeCellProps {
  leftWidth?: number;
  rightWidth?: number;
  disabled?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSwipeCellProps>(), {
  leftWidth: 0,
  rightWidth: 80,
  disabled: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  open: [payload: { position: 'left' | 'right' }];
  close: [];
}>();

const offset = ref(0);
const dragging = ref(false);
let startX = 0;
let startY = 0;
let startOffset = 0;
let direction: '' | 'horizontal' | 'vertical' = '';

function getTouchPoint(event: unknown): { x: number; y: number } {
  const touches = (event as { touches?: Array<{ clientX: number; clientY: number }> })?.touches;
  const first = touches?.[0];
  return { x: first?.clientX ?? 0, y: first?.clientY ?? 0 };
}

function onTouchStart(event: unknown) {
  if (props.disabled) return;
  const pt = getTouchPoint(event);
  startX = pt.x;
  startY = pt.y;
  startOffset = offset.value;
  direction = '';
  dragging.value = true;
}

function onTouchMove(event: unknown) {
  if (props.disabled || !dragging.value) return;
  const pt = getTouchPoint(event);
  const dx = pt.x - startX;
  const dy = pt.y - startY;

  if (!direction) {
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    direction = Math.abs(dx) >= Math.abs(dy) ? 'horizontal' : 'vertical';
  }
  if (direction === 'vertical') return;

  const next = startOffset + dx;
  offset.value = Math.min(props.leftWidth, Math.max(-props.rightWidth, next));
}

function onTouchEnd() {
  if (props.disabled || !dragging.value) return;
  dragging.value = false;
  if (direction !== 'horizontal') return;

  if (offset.value < -props.rightWidth / 2 && props.rightWidth > 0) {
    offset.value = -props.rightWidth;
    emit('open', { position: 'right' });
  } else if (offset.value > props.leftWidth / 2 && props.leftWidth > 0) {
    offset.value = props.leftWidth;
    emit('open', { position: 'left' });
  } else {
    close();
  }
}

function close() {
  if (offset.value !== 0) {
    offset.value = 0;
    emit('close');
  }
}

function onContentClick() {
  if (offset.value !== 0) {
    close();
  }
}

const mergedStyle = computed(() => styleToString(props.customStyle));
const wrapperStyle = computed(() => {
  const transition = dragging.value ? 'none' : 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)';
  return `transform: translate3d(${offset.value}px, 0, 0); transition: ${transition};`;
});

defineExpose({ close });
</script>

<style lang="scss">
.m-swipe-cell {
  position: relative;
  overflow: hidden;
  width: 100%;

  &__wrapper {
    position: relative;
    width: 100%;
  }

  &__left,
  &__right {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: stretch;
  }

  &__left {
    left: 0;
    transform: translateX(-100%);
  }

  &__right {
    right: 0;
    transform: translateX(100%);
  }
}
</style>
