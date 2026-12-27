<template>
  <m-popup
    :show="show"
    placement="bottom"
    :close-on-overlay-click="closeOnOverlayClick"
    :round="true"
    @update:show="onVisibleChange"
  >
    <view class="m-picker">
      <view class="m-picker__header">
        <view class="m-picker__btn m-picker__btn--cancel" @click="onCancel">{{ cancelText }}</view>
        <text class="m-picker__title">{{ title }}</text>
        <view class="m-picker__btn m-picker__btn--confirm" @click="onConfirm">{{ confirmText }}</view>
      </view>

      <picker-view
        class="m-picker__view"
        indicator-style="height: 88rpx;"
        :value="innerIndices"
        @change="onWheelChange"
      >
        <picker-view-column v-for="(col, colIdx) in normalizedColumns" :key="colIdx">
          <view v-for="(opt, optIdx) in col" :key="optIdx" class="m-picker__item">
            {{ opt.label }}
          </view>
        </picker-view-column>
      </picker-view>
    </view>
  </m-popup>
</template>

<script lang="ts">
export default {
  name: 'MPicker',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import MPopup from '../m-popup/m-popup.vue';
import type { MPickerOption, MPickerProps } from './types';

const props = withDefaults(defineProps<MPickerProps>(), {
  show: false,
  modelValue: () => [],
  columns: () => [],
  title: '请选择',
  cancelText: '取消',
  confirmText: '确认',
  closeOnOverlayClick: true,
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  'update:modelValue': [values: Array<string | number>];
  confirm: [payload: { values: Array<string | number>; options: MPickerOption[] }];
  cancel: [];
}>();

const normalizedColumns = computed<MPickerOption[][]>(() => {
  if (!props.columns || props.columns.length === 0) return [];
  return Array.isArray(props.columns[0]) ? (props.columns as MPickerOption[][]) : [props.columns as MPickerOption[]];
});

const innerIndices = ref<number[]>([]);

function syncIndices() {
  innerIndices.value = normalizedColumns.value.map((col, idx) => {
    const target = props.modelValue[idx];
    const found = col.findIndex((o) => o.value === target);
    return found >= 0 ? found : 0;
  });
}

watch(
  () => [props.show, props.modelValue, props.columns],
  () => {
    syncIndices();
  },
  { immediate: true, deep: true }
);

function onWheelChange(event: unknown) {
  const detail = (event as { detail?: { value?: number[] } })?.detail;
  if (Array.isArray(detail?.value)) {
    innerIndices.value = detail.value;
  }
}

function onVisibleChange(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('cancel');
}

function onCancel() {
  emit('update:show', false);
  emit('cancel');
}

function onConfirm() {
  const options = normalizedColumns.value
    .map((col, idx) => col[innerIndices.value[idx] ?? 0])
    .filter((o): o is MPickerOption => Boolean(o));
  const values = options.map((o) => o.value);
  emit('update:modelValue', values);
  emit('update:show', false);
  emit('confirm', { values, options });
}
</script>

<style lang="scss">
.m-picker {
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);

  &__header {
    height: 96rpx;
    padding: 0 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &__title {
    font-size: 30rpx;
    font-weight: 700;
  }

  &__btn {
    font-size: 28rpx;
    font-weight: 500;
    padding: 12rpx 8rpx;

    &--cancel {
      color: var(--m-text-color-secondary);
    }

    &--confirm {
      color: var(--m-primary-color);
      font-weight: 600;
    }
  }

  &__view {
    width: 100%;
    height: 440rpx;
  }

  &__item {
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    font-size: 30rpx;
    color: var(--m-text-color-primary);
  }
}
</style>
