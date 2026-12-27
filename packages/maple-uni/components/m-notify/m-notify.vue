<template>
  <root-portal v-if="portalMounted" :enable="true">
    <view :class="['m-notify-host', `m-theme-${portalTheme.theme}`]" :style="hostStyle">
      <m-transition :show="innerShow" name="slide-down" :duration="240" @after-leave="onAfterLeave">
        <view :class="['m-notify', `m-notify--${theme}`]" @click="emit('click')">
          <m-icon name="bell" size="28rpx" color="currentColor" />
          <text class="m-notify__text">{{ message }}</text>
        </view>
      </m-transition>
    </view>
  </root-portal>
</template>

<script lang="ts">
export default {
  name: 'MNotify',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { usePortalTheme } from '../../common/composables/usePortalTheme';
import { getNavMetrics } from '../../common/platform/system';
import MIcon from '../m-icon/m-icon.vue';
import MTransition from '../m-transition/m-transition.vue';

export type MNotifyTheme = 'primary' | 'success' | 'warning' | 'danger';

export interface MNotifyProps {
  show?: boolean;
  message?: string;
  theme?: MNotifyTheme;
  duration?: number;
  offsetTop?: number;
}

const props = withDefaults(defineProps<MNotifyProps>(), {
  show: false,
  message: '',
  theme: 'primary',
  duration: 2400,
  offsetTop: -1,
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  click: [];
  close: [];
}>();

const portalTheme = usePortalTheme();
const metrics = getNavMetrics();
const portalMounted = ref(props.show);
const innerShow = ref(props.show);
let timer: ReturnType<typeof setTimeout> | null = null;

function clearTimer() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
}

watch(
  () => props.show,
  (val) => {
    clearTimer();
    if (val) {
      portalMounted.value = true;
      nextTick(() => {
        innerShow.value = true;
      });
      if (props.duration > 0) {
        timer = setTimeout(() => {
          emit('update:show', false);
          emit('close');
        }, props.duration);
      }
    } else {
      innerShow.value = false;
    }
  }
);

onBeforeUnmount(clearTimer);

function onAfterLeave() {
  if (!props.show) portalMounted.value = false;
}

const hostStyle = computed(() => {
  const top = props.offsetTop >= 0 ? props.offsetTop : metrics.totalHeight;
  return `top: ${top}px; ${portalTheme.varsStyle}`.trim();
});
</script>

<style lang="scss">
.m-notify-host {
  position: fixed;
  left: 0;
  right: 0;
  z-index: var(--m-z-toast, 1500);
  pointer-events: none;
}

.m-notify {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  padding: 20rpx 32rpx;
  color: #fff;
  font-size: 26rpx;
  font-weight: 500;

  &--primary {
    background-color: var(--m-primary-color);
  }

  &--success {
    background-color: var(--m-success-color);
  }

  &--warning {
    background-color: var(--m-warning-color);
  }

  &--danger {
    background-color: var(--m-danger-color);
  }
}
</style>
