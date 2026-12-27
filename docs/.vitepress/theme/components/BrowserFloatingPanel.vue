<template>
  <div class="floating-demo-area">
    <span class="floating-background">局部内容背景 · 拖动面板把手</span>
    <section class="browser-floating-panel" :class="{ dragging }" :style="{ height: `${current}px` }">
      <button
        class="floating-drag-handle"
        aria-label="拖动面板高度"
        @pointerdown="start"
        @pointermove="move"
        @pointerup="finish"
        @pointercancel="finish"
      >
        <span />
      </button>
      <div class="floating-demo-body">
        <p>当前高度 {{ Math.round(current) }}px</p>
        <p v-for="n in 8" :key="n">面板内容 {{ n }}</p>
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue';
const props = withDefaults(defineProps<{ modelValue: number; anchors?: number[] }>(), {
  anchors: () => [80, 160, 260],
});
const emit = defineEmits<{ 'update:modelValue': [height: number] }>();
const current = ref(props.modelValue),
  dragging = ref(false);
watch(
  () => props.modelValue,
  (value) => {
    if (!dragging.value) current.value = value;
  }
);
let pointer: number | null = null,
  startY = 0,
  origin = 0;
function start(event: PointerEvent) {
  if (event.button !== 0) return;
  pointer = event.pointerId;
  startY = event.clientY;
  origin = current.value;
  dragging.value = true;
  (event.currentTarget as HTMLElement).setPointerCapture(pointer);
}
function move(event: PointerEvent) {
  if (pointer !== event.pointerId) return;
  current.value = Math.max(
    Math.min(...props.anchors),
    Math.min(Math.max(...props.anchors), origin + startY - event.clientY)
  );
}
function finish(event: PointerEvent) {
  if (pointer !== event.pointerId) return;
  pointer = null;
  dragging.value = false;
  current.value = props.anchors.reduce((best, value) =>
    Math.abs(value - current.value) < Math.abs(best - current.value) ? value : best
  );
  emit('update:modelValue', current.value);
}
</script>
<style scoped lang="scss">
.floating-demo-area {
  position: relative;
  height: 300px;
  overflow: hidden;
  border-radius: 10px;
  background: var(--m-primary-color-light);
}
.floating-background {
  display: block;
  text-align: center;
  padding: 18px 8px;
  color: var(--m-primary-color);
  font-size: 11px;
}
.browser-floating-panel {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 16px 16px 0 0;
  background: var(--m-bg-color-container);
  box-shadow: 0 -6px 20px rgb(0 0 0 / 8%);
  transition: height 0.26s ease;
  display: flex;
  flex-direction: column;
}
.browser-floating-panel.dragging {
  transition: none;
}
.floating-drag-handle {
  display: grid;
  place-items: center;
  width: 100%;
  height: 30px;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: ns-resize;
  touch-action: none;
}
.floating-drag-handle span {
  display: block;
  width: 36px;
  height: 4px;
  border-radius: 8px;
  background: var(--m-text-color-placeholder);
}
.floating-demo-body {
  padding: 0 14px;
  overflow-y: auto;
  overscroll-behavior: contain;
  font-size: 12px;
  color: var(--m-text-color-secondary);
}
</style>
