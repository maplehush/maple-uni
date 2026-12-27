<template>
  <view :class="['m-floating-panel', customClass]" :style="panelStyle">
    <view
      class="m-floating-panel__header"
      @touchstart="onHeaderTouchStart"
      @touchmove.stop.prevent="onTouchMove"
      @touchend="onTouchEnd"
      @touchcancel="onTouchEnd"
    >
      <view class="m-floating-panel__handle" />
    </view>

    <scroll-view
      class="m-floating-panel__body"
      :scroll-y="scrollEnabled"
      @scroll="onBodyScroll"
      @touchstart="onBodyTouchStart"
      @touchmove="onBodyTouchMove"
      @touchend="onTouchEnd"
      @touchcancel="onTouchEnd"
    >
      <slot />
    </scroll-view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MFloatingPanel',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref, watch } from 'vue';
import { styleToString } from '../../common/utils/unit';

export interface MFloatingPanelProps {
  height?: number;
  anchors?: number[];
  contentDraggable?: boolean;
  zIndex?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MFloatingPanelProps>(), {
  height: 120,
  anchors: () => [120, 360, 580],
  contentDraggable: true,
  zIndex: 92,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:height': [height: number];
  'height-change': [payload: { height: number }];
}>();

const currentHeight = ref(props.height);
const dragging = ref(false);
const bodyScrollTop = ref(0);

let startY = 0;
let startHeight = 0;
let dragFromBody = false;

watch(
  () => props.height,
  (val) => {
    currentHeight.value = val;
  }
);

const resolvedAnchors = computed(() => {
  const anchors = props.anchors.filter((height) => Number.isFinite(height) && height >= 0);
  return anchors.length ? anchors : [120, 360, 580];
});
const minAnchor = computed(() => Math.min(...resolvedAnchors.value));
const maxAnchor = computed(() => Math.max(...resolvedAnchors.value));
const scrollEnabled = computed(() => !dragging.value);

function applyDamping(raw: number): number {
  if (raw < minAnchor.value) {
    return minAnchor.value - (minAnchor.value - raw) * 0.25;
  }
  if (raw > maxAnchor.value) {
    return maxAnchor.value + (raw - maxAnchor.value) * 0.25;
  }
  return raw;
}

function getClientY(event: unknown): number {
  return (event as { touches?: Array<{ clientY: number }> })?.touches?.[0]?.clientY ?? 0;
}

function onHeaderTouchStart(event: unknown) {
  startY = getClientY(event);
  startHeight = currentHeight.value;
  dragFromBody = false;
  dragging.value = true;
}

function onBodyScroll(event: unknown) {
  bodyScrollTop.value = (event as { detail?: { scrollTop?: number } })?.detail?.scrollTop ?? 0;
}

function onBodyTouchStart(event: unknown) {
  if (!props.contentDraggable) return;
  startY = getClientY(event);
  startHeight = currentHeight.value;
  dragFromBody = true;
}

function onBodyTouchMove(event: unknown) {
  if (!props.contentDraggable || !dragFromBody) return;
  const dy = startY - getClientY(event);

  if (!dragging.value) {
    const pullingUpToExpand = dy > 6 && currentHeight.value < maxAnchor.value - 2;
    const pullingDownAtTop = dy < -6 && bodyScrollTop.value <= 2;
    if (!pullingUpToExpand && !pullingDownAtTop) return;
    dragging.value = true;
    startY = getClientY(event);
    startHeight = currentHeight.value;
    return;
  }

  currentHeight.value = applyDamping(startHeight + (startY - getClientY(event)));
}

function onTouchMove(event: unknown) {
  if (!dragging.value) return;
  const dy = startY - getClientY(event);
  currentHeight.value = applyDamping(startHeight + dy);
}

function onTouchEnd() {
  dragFromBody = false;
  if (!dragging.value) return;
  dragging.value = false;

  let nearest = resolvedAnchors.value[0];
  let minDiff = Math.abs(currentHeight.value - nearest);
  for (const a of resolvedAnchors.value) {
    const diff = Math.abs(currentHeight.value - a);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = a;
    }
  }
  currentHeight.value = nearest;
  emit('update:height', nearest);
  emit('height-change', { height: nearest });
}

const panelStyle = computed(() => {
  const transition = dragging.value ? 'none' : 'height 0.26s cubic-bezier(0.22, 1, 0.36, 1)';
  const extra = styleToString(props.customStyle);
  return `height: ${currentHeight.value}px; z-index: ${props.zIndex}; transition: ${transition}; ${extra}`.trim();
});
</script>

<style lang="scss">
.m-floating-panel {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--m-bg-color-container);
  border-radius: 32rpx 32rpx 0 0;
  box-shadow: 0 -8rpx 32rpx rgb(0 0 0 / 12%);
  display: flex;
  flex-direction: column;
  padding-bottom: env(safe-area-inset-bottom);
  box-sizing: border-box;

  &__header {
    padding: 20rpx 0 18rpx;
    display: flex;
    justify-content: center;
    flex-shrink: 0;
  }

  &__handle {
    width: 72rpx;
    height: 8rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-border-level-2-color);
  }

  &__body {
    flex: 1;
    min-height: 0;
  }
}

:host {
  display: block;
}
</style>
