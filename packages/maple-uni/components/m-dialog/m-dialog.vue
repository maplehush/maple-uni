<template>
  <m-popup
    :show="show"
    placement="center"
    :round="true"
    :overlay-blur="overlayBlur"
    :close-on-overlay-click="closeOnOverlayClick"
    custom-class="m-dialog-popup"
    @update:show="onVisibleChange"
  >
    <view class="m-dialog">
      <view class="m-dialog__body">
        <text v-if="title" class="m-dialog__title">{{ title }}</text>
        <view v-if="content || $slots.default" class="m-dialog__content">
          <slot>{{ content }}</slot>
        </view>
      </view>

      <view class="m-dialog__footer">
        <view
          v-if="showCancel"
          class="m-dialog__btn m-dialog__btn--cancel"
          hover-class="m-dialog__btn--hover"
          :hover-stay-time="60"
          @click="onCancel"
        >
          {{ cancelText }}
        </view>

        <view v-if="showCancel" class="m-dialog__divider" />

        <view
          :class="['m-dialog__btn', 'm-dialog__btn--confirm', `m-dialog__btn--${confirmTheme}`]"
          hover-class="m-dialog__btn--hover"
          :hover-stay-time="60"
          @click="onConfirm"
        >
          {{ confirmText }}
        </view>
      </view>
    </view>
  </m-popup>
</template>

<script lang="ts">
export default {
  name: 'MDialog',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import MPopup from '../m-popup/m-popup.vue';
import type { MDialogProps } from './types';

withDefaults(defineProps<MDialogProps>(), {
  show: false,
  title: '',
  content: '',
  showCancel: true,
  cancelText: '取消',
  confirmText: '确认',
  confirmTheme: 'primary',
  closeOnOverlayClick: false,
  overlayBlur: false,
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  confirm: [];
  cancel: [];
}>();

function onVisibleChange(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('cancel');
}

function onCancel() {
  emit('update:show', false);
  emit('cancel');
}

function onConfirm() {
  emit('update:show', false);
  emit('confirm');
}
</script>

<style lang="scss">
.m-dialog-popup {
  border-radius: 28rpx;
  box-shadow: 0 20rpx 56rpx rgb(0 0 0 / 16%);
}

.m-dialog {
  width: 100%;
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);

  &__body {
    padding: 44rpx 40rpx 40rpx;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16rpx;
  }

  &__title {
    font-size: 34rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
    line-height: 1.35;
  }

  &__content {
    font-size: 28rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.6;
    word-break: break-word;
  }

  &__footer {
    display: flex;
    align-items: stretch;
    height: 100rpx;
    border-top: 1rpx solid var(--m-border-level-1-color);
  }

  &__divider {
    width: 1rpx;
    background-color: var(--m-border-level-1-color);
    flex-shrink: 0;
  }

  &__btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    line-height: 1;

    &--cancel {
      color: var(--m-text-color-secondary);
      font-weight: 500;
    }

    &--confirm {
      font-weight: 600;
    }

    &--primary {
      color: var(--m-primary-color);
    }

    &--danger {
      color: var(--m-danger-color);
    }

    &--hover {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }
}
</style>
