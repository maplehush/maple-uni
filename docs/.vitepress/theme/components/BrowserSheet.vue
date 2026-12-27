<template>
  <div v-if="show" class="browser-sheet-mask" @click.self="emit('close')">
    <section ref="dialog" class="browser-sheet" role="dialog" :aria-label="title" @keydown.tab="onTab">
      <header>
        <strong>{{ title }}</strong
        ><button aria-label="关闭面板" @click="emit('close')">×</button>
      </header>
      <div class="browser-sheet__body"><slot /></div>
      <footer v-if="showConfirm">
        <button class="demo-action" @click="emit('close')">取消</button
        ><button class="demo-action primary" :disabled="confirmDisabled" @click="emit('confirm')">
          {{ confirmText }}
        </button>
      </footer>
    </section>
  </div>
</template>
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
const props = withDefaults(
  defineProps<{
    show: boolean;
    title: string;
    showConfirm?: boolean;
    confirmDisabled?: boolean;
    confirmText?: string;
  }>(),
  { showConfirm: true, confirmText: '确认' }
);
const emit = defineEmits<{ close: []; confirm: [] }>();
const dialog = ref<HTMLElement>();
let previous: HTMLElement | null = null;
watch(
  () => props.show,
  async (open) => {
    if (open) {
      previous = document.activeElement as HTMLElement;
      await nextTick();
      if (props.show) dialog.value?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
    } else if (previous?.isConnected) previous.focus({ preventScroll: true });
  }
);
function escape(event: KeyboardEvent) {
  if (props.show && event.key === 'Escape') {
    event.preventDefault();
    emit('close');
  }
}
function onTab(event: KeyboardEvent) {
  const nodes = dialog.value?.querySelectorAll<HTMLElement>(
    'button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled)'
  );
  if (!nodes?.length) return;
  const edge = event.shiftKey ? nodes[0] : nodes[nodes.length - 1];
  if (document.activeElement === edge) {
    event.preventDefault();
    nodes[event.shiftKey ? nodes.length - 1 : 0].focus();
  }
}
onMounted(() => window.addEventListener('keydown', escape, true));
onBeforeUnmount(() => window.removeEventListener('keydown', escape, true));
</script>
<style scoped lang="scss">
.browser-sheet-mask {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: flex;
  align-items: flex-end;
  background: rgb(0 0 0 / 40%);
}
.browser-sheet {
  width: 100%;
  max-height: 92%;
  display: flex;
  flex-direction: column;
  border-radius: 16px 16px 0 0;
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  overflow: hidden;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid var(--m-border-level-1-color);
  font-size: 14px;
}
header button {
  padding: 0 5px;
  border: 0;
  background: transparent;
  color: var(--m-text-color-secondary);
  cursor: pointer;
  font-size: 22px;
}
.browser-sheet__body {
  padding: 14px;
  overflow-y: auto;
  overscroll-behavior: contain;
  min-height: 0;
}
footer {
  display: flex;
  gap: 10px;
  padding: 12px 14px;
  border-top: 1px solid var(--m-border-level-1-color);
}
footer button {
  flex: 1;
  justify-content: center;
}
.primary {
  background: var(--m-primary-color);
  border-color: var(--m-primary-color);
  color: white;
}
</style>
