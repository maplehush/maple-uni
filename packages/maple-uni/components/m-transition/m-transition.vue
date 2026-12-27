<template>
  <view
    v-if="shouldRender"
    :class="['m-transition', `m-transition--${name}`, statusClass, customClass]"
    :style="mergedStyle"
    @click="emit('click', $event)"
  >
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MTransition',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { styleToString } from '../../common/utils/unit';
import type { MTransitionProps } from './types';

const props = withDefaults(defineProps<MTransitionProps>(), {
  show: false,
  name: 'fade',
  duration: 240,
  destroyOnClose: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'before-enter': [];
  'after-enter': [];
  'before-leave': [];
  'after-leave': [];
  click: [event: unknown];
}>();

const inited = ref(props.show);
const display = ref(props.show);
const status = ref<'enter' | 'enter-active' | 'leave-active'>(props.show ? 'enter-active' : 'enter');

let enterTimer: ReturnType<typeof setTimeout> | null = null;
let leaveTimer: ReturnType<typeof setTimeout> | null = null;

function clearTimers() {
  if (enterTimer) {
    clearTimeout(enterTimer);
    enterTimer = null;
  }
  if (leaveTimer) {
    clearTimeout(leaveTimer);
    leaveTimer = null;
  }
}

watch(
  () => props.show,
  (val) => {
    clearTimers();
    if (val) {
      inited.value = true;
      display.value = true;
      status.value = 'enter';
      emit('before-enter');
      // 双帧延迟，防止挂载与激活同帧导致小程序 WebView 跳过初始过渡态
      enterTimer = setTimeout(() => {
        status.value = 'enter-active';
        enterTimer = setTimeout(() => {
          emit('after-enter');
        }, props.duration);
      }, 32);
    } else {
      if (!display.value) return;
      status.value = 'leave-active';
      emit('before-leave');
      leaveTimer = setTimeout(() => {
        display.value = false;
        emit('after-leave');
      }, props.duration);
    }
  },
  { immediate: false }
);

onBeforeUnmount(() => {
  clearTimers();
});

const shouldRender = computed(() => (props.destroyOnClose ? display.value : inited.value));
const statusClass = computed(() => `m-transition--${status.value}`);

const mergedStyle = computed(() => {
  const hiddenPart = !props.destroyOnClose && !display.value ? 'display: none;' : '';
  const durPart = `transition-duration: ${props.duration}ms;`;
  const extra = styleToString(props.customStyle);
  return `${durPart} ${hiddenPart} ${extra}`.trim();
});
</script>

<style lang="scss">
.m-transition {
  transition-property: opacity, transform;
  transition-timing-function: var(--m-motion-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  will-change: opacity, transform;

  &--leave-active {
    transition-timing-function: var(--m-motion-ease-in, cubic-bezier(0.4, 0, 1, 1));
  }

  /* fade */
  &--fade.m-transition--enter,
  &--fade.m-transition--leave-active {
    opacity: 0;
  }

  &--fade.m-transition--enter-active {
    opacity: 1;
  }

  /* fade-up */
  &--fade-up.m-transition--enter,
  &--fade-up.m-transition--leave-active {
    opacity: 0;
    transform: translate3d(0, 24rpx, 0);
  }

  &--fade-up.m-transition--enter-active {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  /* fade-down */
  &--fade-down.m-transition--enter,
  &--fade-down.m-transition--leave-active {
    opacity: 0;
    transform: translate3d(0, -24rpx, 0);
  }

  &--fade-down.m-transition--enter-active {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  /* zoom */
  &--zoom.m-transition--enter,
  &--zoom.m-transition--leave-active {
    opacity: 0;
    transform: scale(0.92);
  }

  &--zoom.m-transition--enter-active {
    opacity: 1;
    transform: scale(1);
  }

  /* dialog-bounce */
  &--dialog-bounce.m-transition--enter {
    opacity: 0;
    transform: scale(0.88);
  }

  &--dialog-bounce.m-transition--enter-active {
    opacity: 1;
    transform: scale(1);
    transition-timing-function: var(--m-motion-ease-spring, cubic-bezier(0.34, 1.56, 0.64, 1));
  }

  &--dialog-bounce.m-transition--leave-active {
    opacity: 0;
    transform: scale(0.94);
  }

  /* slide-up */
  &--slide-up.m-transition--enter,
  &--slide-up.m-transition--leave-active {
    transform: translate3d(0, 100%, 0);
  }

  &--slide-up.m-transition--enter-active {
    transform: translate3d(0, 0, 0);
  }

  /* slide-down */
  &--slide-down.m-transition--enter,
  &--slide-down.m-transition--leave-active {
    transform: translate3d(0, -100%, 0);
  }

  &--slide-down.m-transition--enter-active {
    transform: translate3d(0, 0, 0);
  }

  /* slide-left */
  &--slide-left.m-transition--enter,
  &--slide-left.m-transition--leave-active {
    transform: translate3d(-100%, 0, 0);
  }

  &--slide-left.m-transition--enter-active {
    transform: translate3d(0, 0, 0);
  }

  /* slide-right */
  &--slide-right.m-transition--enter,
  &--slide-right.m-transition--leave-active {
    transform: translate3d(100%, 0, 0);
  }

  &--slide-right.m-transition--enter-active {
    transform: translate3d(0, 0, 0);
  }
}
</style>
