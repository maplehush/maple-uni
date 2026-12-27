<template>
  <div class="browser-calendar">
    <strong>{{ year }}年{{ String(month).padStart(2, '0') }}月</strong>
    <div class="calendar-week">
      <span v-for="label in ['一', '二', '三', '四', '五', '六', '日']" :key="label">{{ label }}</span>
    </div>
    <div class="calendar-grid">
      <template v-for="(day, i) in days" :key="i"
        ><span v-if="!day" /><button
          v-else
          :disabled="day.disabled"
          :class="[day.type, day.className]"
          :aria-label="day.dateStr"
          :aria-pressed="['selected', 'start', 'end', 'start-end'].includes(day.type)"
          @click="pick(day)"
        >
          <small v-if="day.topInfo">{{ day.topInfo }}</small
          ><span>{{ day.day }}</span
          ><small>{{
            day.type === 'start'
              ? '开始'
              : day.type === 'end'
                ? '结束'
                : day.type === 'start-end'
                  ? '开始/结束'
                  : day.bottomInfo || ''
          }}</small>
        </button></template
      >
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import type { MCalendarDay, MCalendarValue } from '../../../../packages/maple-uni/components/m-calendar/types';
const props = withDefaults(
  defineProps<{
    modelValue: MCalendarValue;
    type?: 'single' | 'range' | 'multiple';
    year?: number;
    month?: number;
    formatter?: (day: MCalendarDay) => MCalendarDay;
  }>(),
  { type: 'single', year: 2026, month: 5 }
);
const emit = defineEmits<{ 'update:modelValue': [value: MCalendarValue] }>();
const values = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue : props.modelValue ? [props.modelValue] : []
);
const days = computed(() => {
  const total = new Date(props.year, props.month, 0).getDate(),
    offset = (new Date(props.year, props.month - 1, 1).getDay() + 6) % 7;
  const result: Array<MCalendarDay | null> = Array(offset).fill(null);
  for (let d = 1; d <= total; d++) {
    const dateStr = `${props.year}-${String(props.month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    let type: MCalendarDay['type'] = 'normal';
    if (values.value.includes(dateStr))
      type =
        props.type === 'range'
          ? values.value[0] === dateStr && values.value[1] === dateStr
            ? 'start-end'
            : values.value[0] === dateStr
              ? 'start'
              : 'end'
          : 'selected';
    else if (
      props.type === 'range' &&
      values.value.length === 2 &&
      dateStr > values.value[0] &&
      dateStr < values.value[1]
    )
      type = 'middle';
    let day: MCalendarDay = { date: new Date(props.year, props.month - 1, d), dateStr, day: d, type };
    day = props.formatter?.(day) || day;
    if (day.disabled) day.type = 'disabled';
    result.push(day);
  }
  return result;
});
function pick(day: MCalendarDay) {
  if (day.disabled) return;
  if (props.type === 'single') emit('update:modelValue', day.dateStr);
  else if (props.type === 'multiple')
    emit(
      'update:modelValue',
      values.value.includes(day.dateStr)
        ? values.value.filter((d) => d !== day.dateStr)
        : [...values.value, day.dateStr].sort()
    );
  else {
    const [start, end] = values.value;
    emit('update:modelValue', !start || end || day.dateStr < start ? [day.dateStr] : [start, day.dateStr]);
  }
}
</script>
<style scoped lang="scss">
.browser-calendar > strong {
  display: block;
  text-align: center;
  font-size: 13px;
  margin-bottom: 12px;
}
.calendar-week,
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 2px;
}
.calendar-week span {
  text-align: center;
  font-size: 10px;
  color: var(--m-text-color-placeholder);
  padding: 5px 0;
}
.calendar-grid button {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 3px 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--m-text-color-primary);
  cursor: pointer;
  font-size: 12px;
}
.calendar-grid small {
  font-size: 8px;
  min-height: 10px;
  white-space: nowrap;
}
.calendar-grid .selected,
.calendar-grid .start,
.calendar-grid .end,
.calendar-grid .start-end {
  background: var(--m-primary-color);
  color: white;
}
.calendar-grid .middle {
  background: var(--m-primary-color-light);
  color: var(--m-primary-color);
}
.calendar-grid .disabled {
  color: var(--m-text-color-disabled);
}
</style>
