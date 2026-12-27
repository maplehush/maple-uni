<template>
  <m-popup :show="show" placement="bottom" :round="true" @update:show="onVisibleChange">
    <view class="m-dtp">
      <view class="m-dtp__header">
        <view class="m-dtp__btn m-dtp__btn--cancel" @click="onCancel">{{ cancelText }}</view>
        <text class="m-dtp__title">{{ title }}</text>
        <view class="m-dtp__btn m-dtp__btn--confirm" @click="onConfirm">{{ confirmText }}</view>
      </view>

      <picker-view class="m-dtp__view" indicator-style="height: 88rpx;" :value="indices" @change="onWheelChange">
        <picker-view-column v-for="(col, cIdx) in columns" :key="cIdx">
          <view v-for="(item, iIdx) in col" :key="iIdx" class="m-dtp__item">
            {{ item.label }}
          </view>
        </picker-view-column>
      </picker-view>
    </view>
  </m-popup>
</template>

<script lang="ts">
export default {
  name: 'MDateTimePicker',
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
import type { MDateTimePickerProps } from './types';

interface ColItem {
  label: string;
  value: number;
}

const props = withDefaults(defineProps<MDateTimePickerProps>(), {
  show: false,
  modelValue: '',
  mode: 'date',
  title: '选择时间',
  minYear: 2020,
  maxYear: 2035,
  cancelText: '取消',
  confirmText: '确认',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  'update:modelValue': [value: string];
  confirm: [payload: { value: string }];
  cancel: [];
}>();

const pad = (n: number) => String(n).padStart(2, '0');
const makeRange = (start: number, end: number, suffix: string): ColItem[] =>
  Array.from({ length: end - start + 1 }, (_, i) => ({
    label: `${pad(start + i)}${suffix}`,
    value: start + i,
  }));

const selYear = ref(new Date().getFullYear());
const selMonth = ref(new Date().getMonth() + 1);
const indices = ref<number[]>([]);

const daysInMonth = computed(() => new Date(selYear.value, selMonth.value, 0).getDate());

const columns = computed<ColItem[][]>(() => {
  const years = makeRange(props.minYear, props.maxYear, '年');
  const months = makeRange(1, 12, '月');
  const days = makeRange(1, daysInMonth.value, '日');
  const hours = makeRange(0, 23, '时');
  const minutes = makeRange(0, 59, '分');

  if (props.mode === 'year-month') return [years, months];
  if (props.mode === 'time') return [hours, minutes];
  if (props.mode === 'datetime') return [years, months, days, hours, minutes];
  return [years, months, days];
});

function initFromValue() {
  const now = new Date();
  let y = now.getFullYear();
  let m = now.getMonth() + 1;
  let d = now.getDate();
  let hh = now.getHours();
  let mm = now.getMinutes();

  if (props.modelValue) {
    const nums = props.modelValue.match(/\d+/g)?.map(Number) || [];
    if (props.mode === 'time' && nums.length >= 2) {
      [hh, mm] = nums;
    } else if (nums.length >= 2) {
      y = nums[0] ?? y;
      m = nums[1] ?? m;
      d = nums[2] ?? d;
      hh = nums[3] ?? hh;
      mm = nums[4] ?? mm;
    }
  }

  selYear.value = Math.min(props.maxYear, Math.max(props.minYear, y));
  selMonth.value = Math.min(12, Math.max(1, m));
  const clampedDay = Math.min(new Date(selYear.value, selMonth.value, 0).getDate(), Math.max(1, d));

  if (props.mode === 'year-month') {
    indices.value = [selYear.value - props.minYear, selMonth.value - 1];
  } else if (props.mode === 'time') {
    indices.value = [hh, mm];
  } else if (props.mode === 'datetime') {
    indices.value = [selYear.value - props.minYear, selMonth.value - 1, clampedDay - 1, hh, mm];
  } else {
    indices.value = [selYear.value - props.minYear, selMonth.value - 1, clampedDay - 1];
  }
}

watch(
  () => [props.show, props.modelValue, props.mode],
  () => {
    if (props.show) initFromValue();
  },
  { immediate: true }
);

function onWheelChange(event: unknown) {
  const val = (event as { detail?: { value?: number[] } })?.detail?.value;
  if (!Array.isArray(val)) return;
  if (props.mode !== 'time') {
    selYear.value = props.minYear + (val[0] ?? 0);
    selMonth.value = 1 + (val[1] ?? 0);
  }
  indices.value = val;
}

function formatResult(): string {
  const picked = columns.value.map((col, idx) => col[Math.min(col.length - 1, indices.value[idx] ?? 0)]?.value ?? 0);
  if (props.mode === 'year-month') return `${picked[0]}-${pad(picked[1])}`;
  if (props.mode === 'time') return `${pad(picked[0])}:${pad(picked[1])}`;
  if (props.mode === 'datetime') {
    return `${picked[0]}-${pad(picked[1])}-${pad(picked[2])} ${pad(picked[3])}:${pad(picked[4])}`;
  }
  return `${picked[0]}-${pad(picked[1])}-${pad(picked[2])}`;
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
  const value = formatResult();
  emit('update:modelValue', value);
  emit('update:show', false);
  emit('confirm', { value });
}
</script>

<style lang="scss">
.m-dtp {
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
  }
}
</style>
