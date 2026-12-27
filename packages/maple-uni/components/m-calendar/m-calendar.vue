<template>
  <!-- 形态 A：底部弹出日历 -->
  <m-popup v-if="poppable" :show="show" placement="bottom" :round="true" :closable="true" @update:show="onPopupVisible">
    <view :class="['m-calendar', 'm-calendar--popup', customClass]" :style="mergedStyle">
      <view class="m-calendar__title-bar">
        <text class="m-calendar__title">{{ title }}</text>
      </view>

      <view class="m-calendar__month-bar">
        <view class="m-calendar__nav-btn" hover-class="m-calendar__nav-btn--hover" @click="shiftMonth(-1)">
          <m-icon name="chevron-left" size="32rpx" color="currentColor" />
        </view>
        <text class="m-calendar__month-label">{{ monthLabel }}</text>
        <view class="m-calendar__nav-btn" hover-class="m-calendar__nav-btn--hover" @click="shiftMonth(1)">
          <m-icon name="chevron-right" size="32rpx" color="currentColor" />
        </view>
      </view>

      <view class="m-calendar__weekdays">
        <text v-for="w in weekdays" :key="w" class="m-calendar__weekday">{{ w }}</text>
      </view>

      <view class="m-calendar__days">
        <view
          v-for="(cell, idx) in dayCells"
          :key="idx"
          :class="['m-calendar__day', `m-calendar__day--${cell.type}`, cell.className]"
          @click="onDayTap(cell)"
        >
          <template v-if="cell.type !== 'empty'">
            <text v-if="cell.topInfo" class="m-calendar__top-info">{{ cell.topInfo }}</text>
            <text class="m-calendar__num">{{ cell.day }}</text>
            <text v-if="cell.bottomInfo" class="m-calendar__bottom-info">{{ cell.bottomInfo }}</text>
          </template>
        </view>
      </view>

      <view v-if="showConfirm" class="m-calendar__footer">
        <m-button color="primary" :block="true" shape="round" :disabled="!canConfirm" @click="onConfirm">
          {{ confirmText }}
        </m-button>
      </view>
    </view>
  </m-popup>

  <!-- 形态 B：页面内嵌平铺日历 -->
  <view v-else :class="['m-calendar', 'm-calendar--inline', customClass]" :style="mergedStyle">
    <view class="m-calendar__month-bar">
      <view class="m-calendar__nav-btn" hover-class="m-calendar__nav-btn--hover" @click="shiftMonth(-1)">
        <m-icon name="chevron-left" size="32rpx" color="currentColor" />
      </view>
      <text class="m-calendar__month-label">{{ monthLabel }}</text>
      <view class="m-calendar__nav-btn" hover-class="m-calendar__nav-btn--hover" @click="shiftMonth(1)">
        <m-icon name="chevron-right" size="32rpx" color="currentColor" />
      </view>
    </view>

    <view class="m-calendar__weekdays">
      <text v-for="w in weekdays" :key="w" class="m-calendar__weekday">{{ w }}</text>
    </view>

    <view class="m-calendar__days">
      <view
        v-for="(cell, idx) in dayCells"
        :key="idx"
        :class="['m-calendar__day', `m-calendar__day--${cell.type}`, cell.className]"
        @click="onDayTap(cell)"
      >
        <template v-if="cell.type !== 'empty'">
          <text v-if="cell.topInfo" class="m-calendar__top-info">{{ cell.topInfo }}</text>
          <text class="m-calendar__num">{{ cell.day }}</text>
          <text v-if="cell.bottomInfo" class="m-calendar__bottom-info">{{ cell.bottomInfo }}</text>
        </template>
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCalendar',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MButton from '../m-button/m-button.vue';
import MIcon from '../m-icon/m-icon.vue';
import MPopup from '../m-popup/m-popup.vue';
import type { MCalendarDay, MCalendarProps, MCalendarValue } from './types';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatDateStr(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseDate(input?: string | Date): Date | null {
  if (!input) return null;
  if (input instanceof Date) {
    return new Date(input.getFullYear(), input.getMonth(), input.getDate());
  }
  const parts = input.split('-').map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  const d = new Date(input);
  return Number.isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

const props = withDefaults(defineProps<MCalendarProps>(), {
  show: false,
  modelValue: '',
  type: 'single',
  title: '选择日期',
  poppable: true,
  startText: '开始',
  endText: '结束',
  minDate: undefined,
  maxDate: undefined,
  maxRange: 0,
  firstDayOfWeek: 1,
  showConfirm: true,
  confirmText: '确认',
  formatter: undefined,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  'update:modelValue': [value: MCalendarValue];
  select: [value: MCalendarValue];
  confirm: [value: MCalendarValue];
  close: [];
}>();

const innerValue = ref<string[]>([]);
const viewYear = ref(new Date().getFullYear());
const viewMonth = ref(new Date().getMonth());

function syncFromProp(val: MCalendarValue | undefined) {
  if (Array.isArray(val)) {
    innerValue.value = [...val];
  } else if (typeof val === 'string' && val) {
    innerValue.value = [val];
  } else {
    innerValue.value = [];
  }

  const anchor = parseDate(innerValue.value[0]) || parseDate(props.minDate) || new Date();
  viewYear.value = anchor.getFullYear();
  viewMonth.value = anchor.getMonth();
}

watch(() => props.modelValue, syncFromProp, { immediate: true });
watch(
  () => props.show,
  (val) => {
    if (val) syncFromProp(props.modelValue);
  }
);

const resolvedFirstDay = computed(() => ((Math.trunc(props.firstDayOfWeek) % 7) + 7) % 7);
const weekdays = computed(() => {
  const base = ['日', '一', '二', '三', '四', '五', '六'];
  const start = resolvedFirstDay.value;
  return [...base.slice(start), ...base.slice(0, start)];
});

const monthLabel = computed(() => `${viewYear.value}年${pad2(viewMonth.value + 1)}月`);

const minDateObj = computed(() => parseDate(props.minDate));
const maxDateObj = computed(() => parseDate(props.maxDate));

function isDateDisabled(d: Date): boolean {
  const t = d.getTime();
  if (minDateObj.value && t < minDateObj.value.getTime()) return true;
  if (maxDateObj.value && t > maxDateObj.value.getTime()) return true;
  return false;
}

const dayCells = computed<MCalendarDay[]>(() => {
  const firstOfMonth = new Date(viewYear.value, viewMonth.value, 1);
  const totalDays = new Date(viewYear.value, viewMonth.value + 1, 0).getDate();
  const startOffset = (firstOfMonth.getDay() - resolvedFirstDay.value + 7) % 7;

  const cells: MCalendarDay[] = [];
  for (let i = 0; i < startOffset; i += 1) {
    cells.push({
      date: firstOfMonth,
      dateStr: '',
      day: 0,
      type: 'empty',
    });
  }

  const [rangeStart, rangeEnd] = innerValue.value;

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(viewYear.value, viewMonth.value, day);
    const dateStr = formatDateStr(date);
    const disabled = isDateDisabled(date);

    let cellType: MCalendarDay['type'] = disabled ? 'disabled' : 'normal';
    let bottomInfo = '';

    if (!disabled) {
      if (props.type === 'single') {
        if (innerValue.value[0] === dateStr) cellType = 'selected';
      } else if (props.type === 'multiple') {
        if (innerValue.value.includes(dateStr)) cellType = 'selected';
      } else if (props.type === 'range') {
        if (rangeStart && rangeEnd && rangeStart === rangeEnd && dateStr === rangeStart) {
          cellType = 'start-end';
          bottomInfo = `${props.startText}/${props.endText}`;
        } else if (rangeStart && dateStr === rangeStart) {
          cellType = 'start';
          bottomInfo = props.startText;
        } else if (rangeEnd && dateStr === rangeEnd) {
          cellType = 'end';
          bottomInfo = props.endText;
        } else if (rangeStart && rangeEnd && dateStr > rangeStart && dateStr < rangeEnd) {
          cellType = 'middle';
        }
      }
    }

    let cell: MCalendarDay = {
      date,
      dateStr,
      day,
      type: cellType,
      bottomInfo,
      disabled,
    };

    if (props.formatter) {
      cell = props.formatter(cell);
      if (disabled || cell.disabled || cell.type === 'disabled') {
        cell.disabled = true;
        cell.type = 'disabled';
      }
    }

    cells.push(cell);
  }

  return cells;
});

function shiftMonth(delta: number) {
  const next = new Date(viewYear.value, viewMonth.value + delta, 1);
  viewYear.value = next.getFullYear();
  viewMonth.value = next.getMonth();
}

function emitCurrentValue(isConfirm = false) {
  const out: MCalendarValue = props.type === 'single' ? (innerValue.value[0] ?? '') : [...innerValue.value];
  emit('select', out);
  if (!props.poppable || !props.showConfirm || isConfirm) {
    emit('update:modelValue', out);
  }
  if (isConfirm) {
    emit('confirm', out);
    if (props.poppable) {
      emit('update:show', false);
    }
  }
}

function onDayTap(cell: MCalendarDay) {
  if (cell.type === 'empty' || cell.type === 'disabled' || cell.disabled) return;
  const target = cell.dateStr;

  if (props.type === 'single') {
    innerValue.value = [target];
    emitCurrentValue(!props.showConfirm);
    return;
  }

  if (props.type === 'multiple') {
    const exists = innerValue.value.includes(target);
    innerValue.value = exists ? innerValue.value.filter((d) => d !== target) : [...innerValue.value, target].sort();
    emitCurrentValue(false);
    return;
  }

  // range 区间模式
  const [start, end] = innerValue.value;
  if (!start || (start && end)) {
    innerValue.value = [target];
  } else if (target < start) {
    innerValue.value = [target];
  } else {
    let finalEnd = target;
    if (props.maxRange > 0) {
      const startObj = parseDate(start);
      const endObj = parseDate(target);
      if (startObj && endObj) {
        const diffDays = Math.round((endObj.getTime() - startObj.getTime()) / 86400000) + 1;
        if (diffDays > props.maxRange) {
          const capped = new Date(startObj.getFullYear(), startObj.getMonth(), startObj.getDate() + props.maxRange - 1);
          finalEnd = formatDateStr(capped);
        }
      }
    }
    innerValue.value = [start, finalEnd];
  }
  emitCurrentValue(false);
}

const canConfirm = computed(() => {
  if (props.type === 'range') return innerValue.value.length === 2;
  return innerValue.value.length > 0;
});

function onConfirm() {
  if (!canConfirm.value) return;
  emitCurrentValue(true);
}

function onPopupVisible(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('close');
}

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-calendar {
  width: 100%;
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  box-sizing: border-box;

  &--inline {
    border-radius: 24rpx;
    border: 2rpx solid var(--m-border-level-1-color);
    padding: 8rpx 16rpx 24rpx;
  }

  &__title-bar {
    height: 88rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__title {
    font-size: 32rpx;
    font-weight: 700;
  }

  &__month-bar {
    height: 80rpx;
    padding: 0 24rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__nav-btn {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--m-text-color-secondary);

    &--hover {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }

  &__month-label {
    font-size: 30rpx;
    font-weight: 700;
  }

  &__weekdays {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    height: 64rpx;
    align-items: center;
    border-bottom: 1rpx solid var(--m-border-level-1-color);
    margin-bottom: 10rpx;
  }

  &__weekday {
    text-align: center;
    font-size: 24rpx;
    color: var(--m-text-color-secondary);
  }

  &__days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    row-gap: 8rpx;
    padding: 8rpx 12rpx;
  }

  &__top-info,
  &__bottom-info {
    font-size: 18rpx;
    line-height: 1.15;
    color: var(--m-text-color-secondary);
  }

  &__day {
    position: relative;
    height: 92rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 16rpx;
    box-sizing: border-box;

    &--disabled {
      color: var(--m-text-color-disabled);

      .m-calendar__top-info,
      .m-calendar__bottom-info {
        color: var(--m-text-color-disabled);
      }
    }

    &--selected,
    &--start,
    &--end,
    &--start-end {
      background-color: var(--m-primary-color);
      color: #fff;

      .m-calendar__top-info,
      .m-calendar__bottom-info {
        color: rgb(255 255 255 / 90%);
      }
    }

    &--start {
      border-radius: 16rpx 0 0 16rpx;
    }

    &--end {
      border-radius: 0 16rpx 16rpx 0;
    }

    &--middle {
      border-radius: 0;
      background-color: var(--m-primary-color-light);
      color: var(--m-primary-color);
    }
  }

  &__num {
    font-size: 28rpx;
    font-weight: 600;
    line-height: 1.25;
  }

  &__footer {
    padding: 16rpx 32rpx 24rpx;
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
