<template>
  <view class="m-popover">
    <view class="m-popover__trigger" @click="onToggle">
      <slot />
    </view>

    <view v-if="show && closeOnClickOutside" class="m-popover__mask" @click="onClose" />

    <view :class="['m-popover__position', `m-popover__panel--${placement}`]">
      <m-transition
        :show="show"
        name="zoom"
        :duration="180"
        :custom-class="`m-popover__panel m-popover__panel--${theme}`"
      >
        <view v-if="showArrow" :class="['m-popover__arrow', `m-popover__arrow--${placement}`]" />

        <view v-if="actions.length > 0" class="m-popover__actions">
          <view
            v-for="(item, idx) in actions"
            :key="idx"
            :class="['m-popover__action', { 'm-popover__action--disabled': item.disabled }]"
            hover-class="m-popover__action--hover"
            @click.stop="onSelect(item, idx)"
          >
            <m-icon v-if="item.icon" :name="item.icon" size="30rpx" color="currentColor" />
            <text>{{ item.label }}</text>
          </view>
        </view>

        <view v-else class="m-popover__content">
          <slot name="content">{{ content }}</slot>
        </view>
      </m-transition>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MPopover',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import MIcon from '../m-icon/m-icon.vue';
import MTransition from '../m-transition/m-transition.vue';
import type { MPopoverAction, MPopoverProps } from './types';

const props = withDefaults(defineProps<MPopoverProps>(), {
  show: false,
  placement: 'bottom',
  theme: 'dark',
  content: '',
  actions: () => [],
  showArrow: true,
  closeOnClickOutside: true,
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  select: [payload: { action: MPopoverAction; index: number }];
}>();

function onToggle() {
  emit('update:show', !props.show);
}

function onClose() {
  emit('update:show', false);
}

function onSelect(action: MPopoverAction, index: number) {
  if (action.disabled) return;
  emit('update:show', false);
  emit('select', { action, index });
}
</script>

<style lang="scss">
.m-popover {
  position: relative;
  display: inline-flex;

  &__trigger {
    display: inline-flex;
  }

  &__mask {
    position: fixed;
    inset: 0;
    z-index: 80;
  }

  &__position {
    position: absolute;
    z-index: 85;
  }

  &__panel {
    position: relative;
    min-width: 180rpx;
    border-radius: 16rpx;
    box-shadow: 0 12rpx 32rpx rgb(0 0 0 / 16%);
    white-space: nowrap;

    &--dark {
      background-color: #27272a;
      color: #fff;
    }

    &--light {
      background-color: var(--m-bg-color-container);
      color: var(--m-text-color-primary);
      border: 1rpx solid var(--m-border-level-1-color);
    }

    /* 12 方位定位 */
    &--top {
      bottom: calc(100% + 18rpx);
      left: 50%;
      transform: translateX(-50%);
    }

    &--top-start {
      bottom: calc(100% + 18rpx);
      left: 0;
    }

    &--top-end {
      bottom: calc(100% + 18rpx);
      right: 0;
    }

    &--bottom {
      top: calc(100% + 18rpx);
      left: 50%;
      transform: translateX(-50%);
    }

    &--bottom-start {
      top: calc(100% + 18rpx);
      left: 0;
    }

    &--bottom-end {
      top: calc(100% + 18rpx);
      right: 0;
    }

    &--left {
      right: calc(100% + 18rpx);
      top: 50%;
      transform: translateY(-50%);
    }

    &--left-start {
      right: calc(100% + 18rpx);
      top: 0;
    }

    &--left-end {
      right: calc(100% + 18rpx);
      bottom: 0;
    }

    &--right {
      left: calc(100% + 18rpx);
      top: 50%;
      transform: translateY(-50%);
    }

    &--right-start {
      left: calc(100% + 18rpx);
      top: 0;
    }

    &--right-end {
      left: calc(100% + 18rpx);
      bottom: 0;
    }
  }

  /* 12 方位小三角箭头 */
  &__arrow {
    position: absolute;
    width: 16rpx;
    height: 16rpx;
    background-color: inherit;
    transform: rotate(45deg);
    z-index: -1;

    &--top {
      bottom: -8rpx;
      left: 50%;
      margin-left: -8rpx;
    }

    &--top-start {
      bottom: -8rpx;
      left: 28rpx;
    }

    &--top-end {
      bottom: -8rpx;
      right: 28rpx;
    }

    &--bottom {
      top: -8rpx;
      left: 50%;
      margin-left: -8rpx;
    }

    &--bottom-start {
      top: -8rpx;
      left: 28rpx;
    }

    &--bottom-end {
      top: -8rpx;
      right: 28rpx;
    }

    &--left {
      right: -8rpx;
      top: 50%;
      margin-top: -8rpx;
    }

    &--left-start {
      right: -8rpx;
      top: 24rpx;
    }

    &--left-end {
      right: -8rpx;
      bottom: 24rpx;
    }

    &--right {
      left: -8rpx;
      top: 50%;
      margin-top: -8rpx;
    }

    &--right-start {
      left: -8rpx;
      top: 24rpx;
    }

    &--right-end {
      left: -8rpx;
      bottom: 24rpx;
    }
  }

  &__content {
    padding: 18rpx 26rpx;
    font-size: 26rpx;
    line-height: 1.45;
  }

  &__actions {
    min-width: 220rpx;
  }

  &__action {
    padding: 22rpx 28rpx;
    display: flex;
    align-items: center;
    gap: 16rpx;
    font-size: 26rpx;
    border-bottom: 1rpx solid rgb(127 127 127 / 14%);

    &:last-child {
      border-bottom: none;
    }

    &--hover {
      opacity: 0.72;
    }

    &--disabled {
      opacity: 0.4;
    }
  }
}

:host {
  display: inline-flex;
}
</style>
