<template>
  <div
    v-if="show"
    class="browser-popup-mask"
    :class="[placement, { blur }]"
    @click.self="closeOnOverlayClick && emit('close')"
  >
    <section
      ref="panel"
      class="browser-popup-panel"
      :class="[{ round, transparent }, placement]"
      role="dialog"
      :aria-label="title"
      @keydown.tab="onTab"
    >
      <div v-if="showHandle" class="popup-handle" />
      <header v-if="!transparent && !hideHeader && (title || closable)">
        <strong>{{ title }}</strong><button
          v-if="closable && closeBtnPosition === 'top-right'"
          aria-label="关闭弹层"
          @click="emit('close')"
        >
          ×
        </button>
      </header>
      <div class="browser-popup-body"><slot /></div>
      <button
        v-if="closable && closeBtnPosition === 'bottom-center'"
        class="poster-close"
        aria-label="关闭海报"
        @click="emit('close')"
      >
        ×
      </button>
    </section>
  </div>
</template>
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
const props = withDefaults(
  defineProps<{
    show: boolean;
    title: string;
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'center';
    round?: boolean;
    transparent?: boolean;
    closable?: boolean;
    closeOnOverlayClick?: boolean;
    dismissible?: boolean;
    closeBtnPosition?: 'top-right' | 'bottom-center';
    blur?: boolean;
    showHandle?: boolean;
    hideHeader?: boolean;
  }>(),
  {
    placement: 'bottom',
    round: true,
    closable: true,
    closeOnOverlayClick: true,
    dismissible: true,
    closeBtnPosition: 'top-right',
  }
);
const emit = defineEmits<{ close: [] }>();
const panel = ref<HTMLElement>();
let previous: HTMLElement | null = null;
watch(
  () => props.show,
  async (open) => {
    if (open) {
      previous = document.activeElement as HTMLElement;
      await nextTick();
      if (props.show) panel.value?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
    } else if (previous?.isConnected) previous.focus({ preventScroll: true });
  }
);
function escape(event: KeyboardEvent) {
  if (props.show && props.dismissible && event.key === 'Escape') {
    event.preventDefault();
    emit('close');
  }
}
function onTab(event: KeyboardEvent) {
  const buttons = panel.value?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
  if (!buttons?.length) return;
  const edge = event.shiftKey ? buttons[0] : buttons[buttons.length - 1];
  if (document.activeElement === edge) {
    event.preventDefault();
    buttons[event.shiftKey ? buttons.length - 1 : 0].focus();
  }
}
onMounted(() => window.addEventListener('keydown', escape, true));
onBeforeUnmount(() => window.removeEventListener('keydown', escape, true));
</script>
<style scoped lang="scss">
.browser-popup-mask {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: flex;
  background: rgb(0 0 0 / 45%);
}
.browser-popup-mask.blur {
  backdrop-filter: blur(6px);
}
.browser-popup-mask.bottom {
  align-items: flex-end;
}
.browser-popup-mask.top {
  align-items: flex-start;
}
.browser-popup-mask.center {
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.browser-popup-mask.left {
  justify-content: flex-start;
}
.browser-popup-mask.right {
  justify-content: flex-end;
}
.browser-popup-panel {
  position: relative;
  width: 100%;
  max-height: 92%;
  display: flex;
  flex-direction: column;
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
}
.browser-popup-panel.center {
  max-width: 330px;
}
.browser-popup-panel.left,
.browser-popup-panel.right {
  width: 78%;
  max-height: 100%;
  height: 100%;
}
.round.bottom {
  border-radius: 18px 18px 0 0;
}
.round.top {
  border-radius: 0 0 18px 18px;
}
.round.center {
  border-radius: 16px;
}
.round.left {
  border-radius: 0 18px 18px 0;
}
.round.right {
  border-radius: 18px 0 0 18px;
}
.transparent {
  background: transparent;
}
.browser-popup-panel > header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--m-border-level-1-color);
  font-size: 14px;
  flex-shrink: 0;
}
.browser-popup-panel > header button {
  border: 0;
  background: transparent;
  color: var(--m-text-color-secondary);
  font-size: 22px;
  cursor: pointer;
}
.browser-popup-body {
  padding: 16px;
  overflow-y: auto;
  min-height: 0;
  overscroll-behavior: contain;
  font-size: 13px;
  line-height: 1.6;
}
.transparent .browser-popup-body {
  padding: 0;
}
.poster-close {
  flex-shrink: 0;
  align-self: center;
  margin: 16px 0 0;
  width: 32px;
  height: 32px;
  border: 1px solid white;
  border-radius: 50%;
  background: transparent;
  color: white;
  font-size: 20px;
  cursor: pointer;
}
.popup-handle {
  width: 38px;
  height: 4px;
  align-self: center;
  margin: 10px 0 0;
  background: var(--m-text-color-placeholder);
  border-radius: 9px;
}
</style>
