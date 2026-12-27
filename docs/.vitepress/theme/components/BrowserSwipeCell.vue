<template>
  <div class="browser-swipe-cell">
    <div v-if="both" class="swipe-actions swipe-left"><button @click="emit('action', '已读')">已读</button></div>
    <div class="swipe-actions swipe-right">
      <button v-if="both" @click="emit('action', '收藏')">收藏</button
      ><button class="danger" @click="emit('action', '删除')">删除</button>
    </div>
    <div
      ref="content"
      class="swipe-content"
      :class="{ dragging }"
      :style="{ transform: `translateX(${offset}px)` }"
      @pointerdown="start"
      @pointermove="move"
      @pointerup="finish"
      @pointercancel="finish"
    >
      <strong>{{ title }}</strong
      ><span>左右滑动查看操作</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
const props = defineProps<{ title: string; both?: boolean }>();
const emit = defineEmits<{ action: [action: string] }>();
const offset = ref(0),
  dragging = ref(false),
  content = ref<HTMLElement>();
let pointer: number | null = null,
  x = 0,
  y = 0,
  origin = 0,
  horizontal = false;
const right = () => (props.both ? 130 : 70);
function start(event: PointerEvent) {
  if (event.button !== 0) return;
  pointer = event.pointerId;
  x = event.clientX;
  y = event.clientY;
  origin = offset.value;
  horizontal = false;
  dragging.value = true;
  (event.currentTarget as HTMLElement).setPointerCapture(pointer);
}
function move(event: PointerEvent) {
  if (pointer !== event.pointerId) return;
  const dx = event.clientX - x,
    dy = event.clientY - y;
  if (!horizontal && Math.abs(dx) > Math.abs(dy) + 5) horizontal = true;
  if (!horizontal) return;
  if (event.cancelable) event.preventDefault();
  offset.value = Math.min(props.both ? 60 : 0, Math.max(-right(), origin + dx));
}
function finish(event: PointerEvent) {
  if (pointer !== event.pointerId) return;
  pointer = null;
  dragging.value = false;
  offset.value = offset.value > 30 ? 60 : offset.value < -right() / 2 ? -right() : 0;
}
function close() {
  offset.value = 0;
}
function open(side: 'left' | 'right' = 'right') {
  offset.value = side === 'left' && props.both ? 60 : -right();
}
defineExpose({ close, open });
</script>
<style scoped lang="scss">
.browser-swipe-cell {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 8px;
}
.swipe-actions {
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
}
.swipe-left {
  left: 0;
  width: 60px;
}
.swipe-right {
  right: 0;
}
.swipe-actions button {
  width: 60px;
  padding: 0;
  border: 0;
  background: var(--m-primary-color);
  color: white;
  font-size: 12px;
  cursor: pointer;
}
.swipe-actions .danger {
  width: 70px;
  background: var(--m-danger-color);
}
.swipe-content {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-height: 76px;
  padding: 16px 12px;
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  transition: transform 0.24s ease;
  touch-action: pan-y;
  user-select: none;
}
.swipe-content.dragging {
  transition: none;
}
.swipe-content strong {
  font-size: 12px;
  font-weight: 500;
}
.swipe-content span {
  font-size: 11px;
  color: var(--m-text-color-secondary);
}
</style>
