<template>
  <m-popup :show="show" placement="bottom" :round="true" @update:show="onVisibleChange">
    <view class="m-share-sheet">
      <view v-if="title || description" class="m-share-sheet__header">
        <text v-if="title" class="m-share-sheet__title">{{ title }}</text>
        <text v-if="description" class="m-share-sheet__desc">{{ description }}</text>
      </view>

      <scroll-view
        v-for="(row, rIdx) in rows"
        :key="rIdx"
        class="m-share-sheet__row-scroll"
        :scroll-x="true"
        :show-scrollbar="false"
      >
        <view class="m-share-sheet__row">
          <button
            v-for="(opt, oIdx) in row"
            :key="oIdx"
            class="m-share-sheet__item"
            :open-type="opt.openType || undefined"
            @click="onSelect(opt, oIdx)"
          >
            <view
              class="m-share-sheet__icon-box"
              :style="opt.color ? { backgroundColor: opt.color, color: '#ffffff' } : undefined"
            >
              <m-icon :name="opt.icon" size="42rpx" color="currentColor" />
            </view>
            <text class="m-share-sheet__name">{{ opt.name }}</text>
          </button>
        </view>
      </scroll-view>

      <view v-if="cancelText" class="m-share-sheet__cancel" @click="onCancel">
        {{ cancelText }}
      </view>
    </view>
  </m-popup>
</template>

<script lang="ts">
export default {
  name: 'MShareSheet',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed } from 'vue';
import MIcon from '../m-icon/m-icon.vue';
import MPopup from '../m-popup/m-popup.vue';
import type { MShareSheetOption, MShareSheetProps } from './types';

const props = withDefaults(defineProps<MShareSheetProps>(), {
  show: false,
  title: '立即分享给好友',
  description: '',
  options: () => [],
  cancelText: '取消',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  select: [payload: { option: MShareSheetOption; index: number }];
  cancel: [];
}>();

const rows = computed<MShareSheetOption[][]>(() => {
  if (!props.options || props.options.length === 0) return [];
  return Array.isArray(props.options[0])
    ? (props.options as MShareSheetOption[][])
    : [props.options as MShareSheetOption[]];
});

function onVisibleChange(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('cancel');
}

function onSelect(option: MShareSheetOption, index: number) {
  emit('update:show', false);
  emit('select', { option, index });
}

function onCancel() {
  emit('update:show', false);
  emit('cancel');
}
</script>

<style lang="scss">
.m-share-sheet {
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);

  &__header {
    padding: 32rpx 32rpx 16rpx;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 8rpx;
  }

  &__title {
    font-size: 30rpx;
    font-weight: 700;
  }

  &__desc {
    font-size: 24rpx;
    color: var(--m-text-color-secondary);
  }

  &__row-scroll {
    width: 100%;
    white-space: nowrap;
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &__row {
    display: inline-flex;
    padding: 24rpx 20rpx;
    gap: 16rpx;
  }

  &__item {
    width: 148rpx;
    padding: 0;
    margin: 0;
    background: transparent;
    border: none;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: 14rpx;
    line-height: 1.2;

    &::after {
      display: none;
    }
  }

  &__icon-box {
    width: 96rpx;
    height: 96rpx;
    border-radius: 50%;
    background-color: var(--m-bg-color-secondarycontainer);
    color: var(--m-text-color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__name {
    font-size: 24rpx;
    color: var(--m-text-color-secondary);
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
