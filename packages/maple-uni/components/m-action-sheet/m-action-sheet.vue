<template>
  <m-popup
    :show="show"
    placement="bottom"
    :close-on-overlay-click="closeOnOverlayClick"
    :round="true"
    @update:show="onVisibleChange"
  >
    <view class="m-action-sheet">
      <view v-if="description" class="m-action-sheet__desc">{{ description }}</view>

      <view
        v-for="(item, index) in actions"
        :key="index"
        :class="[
          'm-action-sheet__item',
          { 'm-action-sheet__item--danger': item.danger, 'm-action-sheet__item--disabled': item.disabled },
        ]"
        :hover-class="item.disabled ? 'none' : 'm-action-sheet__item--hover'"
        @click="onSelect(item, index)"
      >
        <text class="m-action-sheet__label">{{ item.label }}</text>
        <text v-if="item.subname" class="m-action-sheet__subname">{{ item.subname }}</text>
      </view>

      <template v-if="cancelText">
        <view class="m-action-sheet__gap" />
        <view class="m-action-sheet__cancel" hover-class="m-action-sheet__item--hover" @click="onCancel">
          {{ cancelText }}
        </view>
      </template>
    </view>
  </m-popup>
</template>

<script lang="ts">
export default {
  name: 'MActionSheet',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import MPopup from '../m-popup/m-popup.vue';
import type { MActionSheetItem, MActionSheetProps } from './types';

withDefaults(defineProps<MActionSheetProps>(), {
  show: false,
  description: '',
  actions: () => [],
  cancelText: '取消',
  closeOnOverlayClick: true,
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  select: [payload: { item: MActionSheetItem; index: number }];
  cancel: [];
}>();

function onVisibleChange(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('cancel');
}

function onSelect(item: MActionSheetItem, index: number) {
  if (item.disabled) return;
  emit('update:show', false);
  emit('select', { item, index });
}

function onCancel() {
  emit('update:show', false);
  emit('cancel');
}
</script>

<style lang="scss">
.m-action-sheet {
  display: flex;
  flex-direction: column;
  background-color: var(--m-bg-color-container);

  &__desc {
    padding: 28rpx 32rpx;
    text-align: center;
    font-size: 24rpx;
    color: var(--m-text-color-secondary);
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &__item {
    padding: 30rpx 32rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6rpx;
    border-bottom: 1rpx solid var(--m-border-level-1-color);
    color: var(--m-text-color-primary);

    &--danger {
      color: var(--m-danger-color);
    }

    &--disabled {
      color: var(--m-text-color-disabled);
    }

    &--hover {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }

  &__label {
    font-size: 30rpx;
    font-weight: 500;
  }

  &__subname {
    font-size: 22rpx;
    color: var(--m-text-color-secondary);
  }

  &__gap {
    height: 16rpx;
    background-color: var(--m-bg-color-page);
  }

  &__cancel {
    padding: 30rpx 32rpx;
    text-align: center;
    font-size: 30rpx;
    font-weight: 500;
    color: var(--m-text-color-secondary);
  }
}
</style>
