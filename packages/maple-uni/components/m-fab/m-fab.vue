<template>
  <view :class="['m-fab-host', { 'm-fab-host--dragging': dragging }]" :style="fabStyle">
    <m-transition v-if="actions.length > 0" :show="expanded" name="fade-up" :duration="180" custom-class="m-fab__menu">
      <view
        v-for="(act, idx) in actions"
        :key="idx"
        class="m-fab__action"
        hover-class="m-fab__action--hover"
        @click.stop="onActionTap(act, idx)"
      >
        <m-icon v-if="act.icon" :name="act.icon" size="30rpx" color="var(--m-primary-color)" />
        <text class="m-fab__action-label">{{ act.label }}</text>
      </view>
    </m-transition>

    <view
      :class="['m-fab', { 'm-fab--pill': Boolean(text) }, customClass]"
      hover-class="m-fab--hover"
      @touchstart="onTouchStart"
      @touchmove.stop.prevent="onTouchMove"
      @touchend="onTouchEnd"
      @click="onClick"
    >
      <m-icon v-if="icon" :name="expanded && actions.length > 0 ? 'x' : icon" size="40rpx" color="currentColor" />
      <text v-if="text" class="m-fab__text">{{ text }}</text>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MFab',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, onMounted, ref } from 'vue';
import { getNavMetrics } from '../../common/platform/system';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import MTransition from '../m-transition/m-transition.vue';

export interface MFabAction {
  label: string;
  icon?: string;
}

export interface MFabProps {
  icon?: string;
  text?: string;
  actions?: MFabAction[];
  draggable?: boolean;
  magnetic?: boolean;
  gap?: number;
  zIndex?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MFabProps>(), {
  icon: 'plus',
  text: '',
  actions: () => [],
  draggable: true,
  magnetic: true,
  gap: 16,
  zIndex: 96,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
  select: [payload: { action: MFabAction; index: number }];
}>();

const metrics = getNavMetrics();
const winWidth = ref(375);
const winHeight = ref(667);
const posX = ref(300);
const posY = ref(520);
const dragging = ref(false);
const expanded = ref(false);

let startX = 0;
let startY = 0;
let originX = 0;
let originY = 0;
let moved = false;

onMounted(() => {
  try {
    const win = typeof uni.getWindowInfo === 'function' ? uni.getWindowInfo() : null;
    if (win) {
      winWidth.value = win.windowWidth || 375;
      winHeight.value = win.windowHeight || 667;
    }
  } catch {
    // 保留兜底尺寸
  }
  const approxW = props.text ? 96 : 52;
  posX.value = winWidth.value - approxW - props.gap;
  posY.value = winHeight.value - 132;
});

function getTouch(event: unknown): { x: number; y: number } {
  const first = (event as { touches?: Array<{ clientX: number; clientY: number }> })?.touches?.[0];
  return { x: first?.clientX ?? 0, y: first?.clientY ?? 0 };
}

function onTouchStart(event: unknown) {
  if (!props.draggable) return;
  const pt = getTouch(event);
  startX = pt.x;
  startY = pt.y;
  originX = posX.value;
  originY = posY.value;
  moved = false;
  dragging.value = true;
}

function onTouchMove(event: unknown) {
  if (!props.draggable || !dragging.value) return;
  const pt = getTouch(event);
  const dx = pt.x - startX;
  const dy = pt.y - startY;
  if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
    moved = true;
    expanded.value = false;
  }

  const approxW = props.text ? 96 : 52;
  const approxH = 52;
  const minY = metrics.totalHeight + 12;
  posX.value = Math.min(winWidth.value - approxW - props.gap, Math.max(props.gap, originX + dx));
  posY.value = Math.min(winHeight.value - approxH - 36, Math.max(minY, originY + dy));
}

function onTouchEnd() {
  if (!props.draggable || !dragging.value) return;
  dragging.value = false;
  if (props.magnetic) {
    const approxW = props.text ? 96 : 52;
    const mid = (winWidth.value - approxW) / 2;
    posX.value = posX.value >= mid ? winWidth.value - approxW - props.gap : props.gap;
  }
}

function onClick(event: unknown) {
  if (moved) {
    moved = false;
    return;
  }
  if (props.actions.length > 0) {
    expanded.value = !expanded.value;
  }
  emit('click', event);
}

function onActionTap(action: MFabAction, index: number) {
  expanded.value = false;
  emit('select', { action, index });
}

const fabStyle = computed(() => {
  const transition = dragging.value ? 'none' : 'left 0.24s cubic-bezier(0.22, 1, 0.36, 1), top 0.24s ease';
  const extra = styleToString(props.customStyle);
  return `left: ${posX.value}px; top: ${posY.value}px; z-index: ${props.zIndex}; transition: ${transition}; ${extra}`.trim();
});
</script>

<style lang="scss">
.m-fab-host {
  position: fixed;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 16rpx;
}

.m-fab {
  min-width: 100rpx;
  height: 100rpx;
  border-radius: var(--m-radius-round);
  background-color: var(--m-primary-color);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  box-sizing: border-box;
  box-shadow: 0 12rpx 32rpx rgb(var(--m-primary-rgb) / 36%);

  &--pill {
    padding: 0 32rpx;
  }

  &--hover {
    opacity: 0.88;
    transform: scale(0.95);
  }

  &__text {
    font-size: 26rpx;
    font-weight: 600;
  }

  &__menu {
    position: absolute;
    bottom: 118rpx;
    right: 0;
    display: flex;
    flex-direction: column;
    gap: 14rpx;
  }

  &__action {
    padding: 16rpx 24rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-bg-color-container);
    border: 2rpx solid var(--m-border-level-1-color);
    box-shadow: 0 8rpx 24rpx rgb(0 0 0 / 12%);
    display: inline-flex;
    align-items: center;
    gap: 10rpx;
    white-space: nowrap;

    &--hover {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }

  &__action-label {
    font-size: 24rpx;
    font-weight: 600;
    color: var(--m-text-color-primary);
  }
}
</style>
