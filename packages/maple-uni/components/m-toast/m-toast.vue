<template>
  <root-portal v-if="portalMounted" :enable="true">
    <view
      :class="[
        'm-toast-host',
        `m-toast-host--${position}`,
        `m-theme-${portalTheme.theme}`,
        { 'm-toast-host--forbid': forbidClick && innerShow },
      ]"
      :style="hostStyle"
      @touchmove.stop.prevent="noop"
    >
      <m-transition
        :show="innerShow"
        :name="position === 'top' ? 'fade-down' : 'zoom'"
        :duration="220"
        @after-leave="onAfterLeave"
      >
        <view
          :class="[
            'm-toast',
            `m-toast--${resolvedSurface}`,
            `m-toast--${resolvedDirection}`,
            {
              'm-toast--pill': resolvedDirection === 'row' && !description,
              'm-toast--card': resolvedDirection === 'column',
            },
            customClass,
          ]"
          :style="toastStyle"
        >
          <view v-if="resolvedIcon" :class="['m-toast__icon', `m-toast__icon--${theme}`]">
            <m-icon
              :name="resolvedIcon"
              :size="resolvedDirection === 'column' ? '56rpx' : '34rpx'"
              color="currentColor"
              :spin="theme === 'loading'"
            />
          </view>

          <view class="m-toast__body">
            <text v-if="title" class="m-toast__title">{{ title }}</text>
            <text v-if="description" class="m-toast__desc">{{ description }}</text>
          </view>
        </view>
      </m-transition>
    </view>
  </root-portal>
</template>

<script lang="ts">
export default {
  name: 'MToast',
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
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import MTransition from '../m-transition/m-transition.vue';
import type { MToastProps, MToastTheme } from './types';

const ICON_MAP: Record<MToastTheme, string> = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  error: 'circle-x',
  loading: 'loader-circle',
  none: '',
};

const props = withDefaults(defineProps<MToastProps>(), {
  show: false,
  title: '',
  description: '',
  theme: 'info',
  position: 'top',
  surface: 'auto',
  direction: undefined,
  forbidClick: false,
  duration: 2000,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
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
  () => [props.show, props.title, props.theme, props.position, props.duration],
  () => {
    clearTimer();
    if (props.show) {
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
  },
  { immediate: true }
);

onBeforeUnmount(clearTimer);

function onAfterLeave() {
  if (!props.show) portalMounted.value = false;
}

function noop() {
  // 阻止穿透滚动
}

const resolvedIcon = computed(() => ICON_MAP[props.theme] || '');

const resolvedSurface = computed<'light' | 'dark'>(() => {
  if (props.surface !== 'auto') return props.surface;
  return props.position === 'center' ? 'dark' : 'light';
});

const resolvedDirection = computed<'row' | 'column'>(() => {
  if (props.direction) return props.direction;
  return props.position === 'center' && Boolean(resolvedIcon.value) ? 'column' : 'row';
});

const hostStyle = computed(() => {
  const topPart = props.position === 'top' ? `padding-top: ${metrics.totalHeight + 12}px;` : '';
  return `${topPart} ${portalTheme.varsStyle}`.trim();
});

const toastStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-toast-host {
  position: fixed;
  inset: 0;
  z-index: var(--m-z-toast, 2000);
  display: flex;
  justify-content: center;
  pointer-events: none;
  padding: 0 32rpx;
  box-sizing: border-box;

  &--top {
    align-items: flex-start;
  }

  &--center {
    align-items: center;
  }

  &--forbid {
    pointer-events: auto;
  }
}

.m-toast {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 620rpx;
  box-sizing: border-box;
  box-shadow: 0 14rpx 40rpx rgb(0 0 0 / 16%);

  &--light {
    background-color: var(--m-bg-color-container);
    color: var(--m-text-color-primary);
    border: 1rpx solid var(--m-border-level-1-color);
  }

  &--dark {
    background-color: rgb(24 24 28 / 88%);
    color: #fff;
  }

  &--row {
    flex-direction: row;
    gap: 14rpx;
    padding: 20rpx 32rpx;
    border-radius: 24rpx;
  }

  &--pill {
    border-radius: var(--m-radius-round);
  }

  &--card {
    flex-direction: column;
    gap: 18rpx;
    min-width: 224rpx;
    padding: 36rpx 40rpx;
    border-radius: 28rpx;
    text-align: center;
  }

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    &--info,
    &--loading {
      color: var(--m-primary-color);
    }

    &--success {
      color: var(--m-success-color);
    }

    &--warning {
      color: var(--m-warning-color);
    }

    &--error {
      color: var(--m-danger-color);
    }
  }

  &--dark &__icon--info,
  &--dark &__icon--loading {
    color: #fff;
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 6rpx;
    min-width: 0;
  }

  &__title {
    font-size: 28rpx;
    font-weight: 600;
    line-height: 1.35;
  }

  &__desc {
    font-size: 22rpx;
    opacity: 0.78;
    line-height: 1.4;
  }
}
</style>
