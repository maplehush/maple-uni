<template>
  <div class="popover-trigger-wrap">
    <button ref="trigger" class="demo-action" :aria-expanded="open" @click="toggle">{{ label }}</button>
  </div>
  <div v-if="open" class="browser-popover-mask" @click="open = false" />
  <div
    v-if="open"
    class="browser-popover"
    :class="theme"
    :style="{ left: `${x}px`, top: `${y}px` }"
    :data-placement="placement"
    :role="actions?.length ? 'menu' : 'tooltip'"
  >
    <template v-if="actions?.length"
      ><button
        v-for="action in actions"
        :key="action.label"
        :disabled="action.disabled"
        role="menuitem"
        @click="
          emit('select', action.label);
          open = false;
        "
      >
        <MIcon v-if="action.icon" :name="action.icon" size="15px" aria-hidden="true" />{{ action.label }}
      </button></template
    >
    <p v-else>这是一条气泡提示</p>
  </div>
</template>
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import MIcon from '../../../../packages/maple-uni/components/m-icon/m-icon.vue';
const props = withDefaults(
  defineProps<{
    label: string;
    placement?: 'top' | 'bottom' | 'left' | 'right';
    theme?: 'dark' | 'light';
    actions?: { label: string; icon?: string; disabled?: boolean }[];
  }>(),
  { placement: 'bottom', theme: 'dark' }
);
const emit = defineEmits<{ select: [label: string] }>();
const trigger = ref<HTMLButtonElement>(),
  open = ref(false),
  x = ref(0),
  y = ref(0);
function position() {
  const rect = trigger.value?.getBoundingClientRect(),
    screen = trigger.value?.closest<HTMLElement>('.phone-sim__screen')?.getBoundingClientRect();
  if (!rect || !screen) return;
  const width = 120,
    height = props.actions?.length ? props.actions.length * 40 : 50;
  let left = rect.left - screen.left + (rect.width - width) / 2,
    top = rect.bottom - screen.top + 8;
  if (props.placement === 'top') top = rect.top - screen.top - height - 8;
  if (props.placement === 'left') {
    left = rect.left - screen.left - width - 8;
    top = rect.top - screen.top;
  }
  if (props.placement === 'right') {
    left = rect.right - screen.left + 8;
    top = rect.top - screen.top;
  }
  x.value = Math.min(screen.width - width - 8, Math.max(8, left));
  y.value = Math.min(screen.height - height - 8, Math.max(8, top));
}
async function toggle() {
  open.value = !open.value;
  if (open.value) {
    await nextTick();
    position();
  }
}
watch(
  () => props.placement,
  () => {
    if (open.value) position();
  }
);
function escape(event: KeyboardEvent) {
  if (open.value && event.key === 'Escape') {
    event.preventDefault();
    open.value = false;
  }
}
onMounted(() => window.addEventListener('keydown', escape, true));
onBeforeUnmount(() => window.removeEventListener('keydown', escape, true));
</script>
<style scoped lang="scss">
.popover-trigger-wrap {
  display: flex;
  justify-content: center;
  padding: 24px 0;
}
.browser-popover-mask {
  position: fixed;
  inset: 0;
  z-index: 35;
  background: transparent;
}
.browser-popover {
  position: fixed;
  width: 120px;
  z-index: 36;
  border-radius: 8px;
  box-shadow: 0 6px 20px rgb(0 0 0 / 18%);
  font-size: 12px;
}
.browser-popover.dark {
  background: #27272a;
  color: white;
}
.browser-popover.light {
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  border: 1px solid var(--m-border-level-1-color);
}
.browser-popover p {
  margin: 0;
  padding: 14px 8px;
}
.browser-popover button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  padding: 10px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
}
</style>

<style scoped lang="scss">
.browser-popover::before {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  background: inherit;
  transform: rotate(45deg);
  z-index: -1;
}
.browser-popover[data-placement='bottom']::before {
  top: -4px;
  left: calc(50% - 4px);
}
.browser-popover[data-placement='top']::before {
  bottom: -4px;
  left: calc(50% - 4px);
}
.browser-popover[data-placement='left']::before {
  right: -4px;
  top: 16px;
}
.browser-popover[data-placement='right']::before {
  left: -4px;
  top: 16px;
}
</style>
