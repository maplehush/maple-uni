<template>
  <div class="phone-demo">
    <DemoSection scene-id="fab-basic" title="基础悬浮按钮"
      ><p class="demo-caption">按钮固定在手机屏内右下角。</p>
      <button class="demo-action" @click="activate('basic')">体验基础按钮</button></DemoSection
    >
    <DemoSection scene-id="fab-actions" title="快捷菜单"
      ><p class="demo-caption">启用后点击右下角加号展开快捷操作。</p>
      <button class="demo-action" @click="activate('actions')">体验快捷菜单</button></DemoSection
    >
    <DemoSection scene-id="fab-draggable" title="拖拽吸附"
      ><p class="demo-caption">启用后可拖动右下角按钮，松开后贴边。</p>
      <button class="demo-action" @click="activate('draggable')">体验拖拽吸附</button></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
    <div class="browser-fab-host" :class="{ dragging }" :style="position">
      <div v-if="mode === 'actions' && expanded" class="browser-fab-menu">
        <button
          v-for="action in actions"
          :key="action.label"
          @click="
            result = `已选择：${action.label}`;
            expanded = false;
          "
        >
          <MIcon :name="action.icon" aria-hidden="true" />{{ action.label }}
        </button>
      </div>
      <button
        ref="fab"
        class="browser-fab"
        :aria-label="mode === 'draggable' ? '拖拽悬浮按钮' : '悬浮操作按钮'"
        :aria-expanded="mode === 'actions' ? expanded : undefined"
        @pointerdown="onDown"
        @pointermove="onMove"
        @pointerup="onUp"
        @pointercancel="onCancel"
        @click="onClick"
      >
        <MIcon :name="expanded ? 'x' : 'plus'" size="24px" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
type Mode = 'basic' | 'actions' | 'draggable';
const mode = ref<Mode>('basic'),
  expanded = ref(false),
  dragging = ref(false),
  result = ref('点击手机屏内悬浮按钮查看反馈');
const fab = ref<HTMLButtonElement>();
const x = ref<number | null>(null),
  y = ref<number | null>(null);
const position = computed(() =>
  x.value === null ? {} : { left: `${x.value}px`, top: `${y.value}px`, right: 'auto', bottom: 'auto' }
);
const actions = [
  { label: '拍照', icon: 'camera' },
  { label: '分享', icon: 'share-2' },
  { label: '收藏', icon: 'star' },
];
let pointer: number | null = null,
  originX = 0,
  originY = 0,
  startX = 0,
  startY = 0,
  moved = false;
let observer: ResizeObserver | undefined;
function bounds() {
  return fab.value?.closest<HTMLElement>('.phone-sim__screen')?.getBoundingClientRect();
}
function activate(value: Mode) {
  mode.value = value;
  expanded.value = false;
  x.value = null;
  y.value = null;
  result.value = '当前模式：' + value;
}
function onDown(event: PointerEvent) {
  if (mode.value !== 'draggable' || event.button !== 0 || pointer !== null) return;
  const rect = bounds(),
    box = fab.value?.getBoundingClientRect();
  if (!rect || !box) return;
  pointer = event.pointerId;
  startX = event.clientX;
  startY = event.clientY;
  originX = box.left - rect.left;
  originY = box.top - rect.top;
  moved = false;
  dragging.value = true;
  fab.value?.setPointerCapture(pointer);
}
function onMove(event: PointerEvent) {
  if (pointer !== event.pointerId) return;
  const rect = bounds();
  if (!rect) return;
  const dx = event.clientX - startX,
    dy = event.clientY - startY;
  if (Math.hypot(dx, dy) > 5) moved = true;
  if (!moved) return;
  x.value = Math.max(12, Math.min(rect.width - 64, originX + dx));
  y.value = Math.max(12, Math.min(rect.height - 64, originY + dy));
}
function finishDrag(event: PointerEvent) {
  if (pointer !== event.pointerId) return;
  const rect = bounds();
  if (moved && rect && x.value !== null) {
    x.value = x.value + 26 < rect.width / 2 ? 12 : rect.width - 64;
    result.value = '已拖动并贴边';
  }
  if (fab.value?.hasPointerCapture(pointer)) fab.value.releasePointerCapture(pointer);
  pointer = null;
  dragging.value = false;
}
function onUp(event: PointerEvent) {
  finishDrag(event);
}
function onCancel(event: PointerEvent) {
  finishDrag(event);
  moved = false;
}
function onClick() {
  if (moved) {
    moved = false;
    return;
  }
  if (mode.value === 'actions') expanded.value = !expanded.value;
  else result.value = '已点击悬浮按钮';
}
onMounted(() => {
  const screen = fab.value?.closest<HTMLElement>('.phone-sim__screen');
  if (screen) {
    observer = new ResizeObserver(() => {
      const rect = bounds();
      if (rect && x.value !== null) {
        x.value = Math.max(12, Math.min(rect.width - 64, x.value));
        y.value = Math.max(12, Math.min(rect.height - 64, y.value || 12));
      }
    });
    observer.observe(screen);
  }
});
onBeforeUnmount(() => observer?.disconnect());
</script>
<style scoped lang="scss">
.browser-fab-host {
  position: fixed;
  right: 16px;
  bottom: 18px;
  z-index: 10;
  width: 52px;
  height: 52px;
  transition:
    left 0.24s ease,
    top 0.24s ease;
}
.browser-fab-host.dragging {
  transition: none;
}
.browser-fab {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--m-primary-color);
  color: #fff;
  box-shadow: 0 6px 16px rgb(var(--m-primary-rgb) / 30%);
  cursor: pointer;
  touch-action: none;
}
.browser-fab-menu {
  position: absolute;
  right: 0;
  bottom: 64px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.browser-fab-menu button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 99px;
  border: 1px solid var(--m-border-level-1-color);
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  white-space: nowrap;
  cursor: pointer;
}
</style>
