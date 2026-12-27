<template>
  <m-transition
    :show="visible"
    :name="transition"
    :duration="220"
    :custom-class="hostClasses"
    :custom-style="hostStyle"
  >
    <view
      :class="['m-back-top__btn', `m-back-top__btn--${theme}`, { 'm-back-top__btn--pill': Boolean(text) }]"
      hover-class="m-back-top__btn--hover"
      @click="onTap"
    >
      <m-icon :name="icon" size="36rpx" color="currentColor" />
      <text v-if="text" class="m-back-top__text">{{ text }}</text>
    </view>
  </m-transition>
</template>

<script lang="ts">
export default {
  name: 'MBackTop',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import MTransition from '../m-transition/m-transition.vue';
import type { MTransitionName } from '../m-transition/types';

export type MBackTopTheme = 'light' | 'primary' | 'dark';

export interface MBackTopProps {
  scrollTop?: number;
  visibilityHeight?: number;
  theme?: MBackTopTheme;
  icon?: string;
  text?: string;
  fixed?: boolean;
  autoBackTop?: boolean;
  right?: string | number;
  bottom?: string | number;
  transition?: MTransitionName;
  duration?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MBackTopProps>(), {
  scrollTop: 0,
  visibilityHeight: 200,
  theme: 'primary',
  icon: 'arrow-up',
  text: '',
  fixed: true,
  autoBackTop: true,
  right: '32rpx',
  bottom: '120rpx',
  transition: 'zoom',
  duration: 300,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [];
}>();

const visible = computed(() => props.scrollTop >= props.visibilityHeight);

const hostClasses = computed(() => {
  const list = ['m-back-top', props.fixed ? 'm-back-top--fixed' : 'm-back-top--absolute'];
  if (props.customClass) list.push(props.customClass);
  return list.join(' ');
});

const hostStyle = computed(() => {
  const parts = [`right: ${addUnit(props.right) || '32rpx'};`, `bottom: ${addUnit(props.bottom) || '120rpx'};`];
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});

let lastClickAt = 0;

function onTap() {
  const now = Date.now();
  if (now - lastClickAt < 300) return;
  lastClickAt = now;

  emit('click');
  if (props.fixed && props.autoBackTop) {
    uni.pageScrollTo({
      scrollTop: 0,
      duration: props.duration,
    });
  }
}
</script>

<style lang="scss">
.m-back-top {
  z-index: 95;

  &--fixed {
    position: fixed;
  }

  &--absolute {
    position: absolute;
  }

  &__btn {
    min-width: 84rpx;
    height: 84rpx;
    border-radius: var(--m-radius-round);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    box-sizing: border-box;
    box-shadow: 0 10rpx 28rpx rgb(0 0 0 / 14%);

    &--pill {
      padding: 0 26rpx;
    }

    &--light {
      background-color: var(--m-bg-color-container);
      border: 2rpx solid var(--m-border-level-1-color);
      color: var(--m-text-color-primary);
    }

    &--primary {
      background-color: var(--m-primary-color);
      color: #fff;
    }

    &--dark {
      background-color: #1f2329;
      color: #fff;
    }

    &--hover {
      opacity: 0.85;
      transform: scale(0.95);
    }
  }

  &__text {
    font-size: 24rpx;
    font-weight: 600;
  }
}
</style>
