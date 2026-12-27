<template>
  <div class="phone-demo">
    <DemoSection scene-id="dt-picker-date" title="日期选择"
      ><button class="demo-cell-btn" @click="open('date')">
        <span>选择日期</span><span>{{ results.date || '请选择' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="dt-picker-datetime" title="日期时间"
      ><button class="demo-cell-btn" @click="open('datetime')">
        <span>日期与时间</span><span>{{ results.datetime || '请选择' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="dt-picker-time" title="时间选择"
      ><button class="demo-cell-btn" @click="open('time')">
        <span>选择时间</span><span>{{ results.time || '请选择' }} ›</span>
      </button></DemoSection
    >
    <BrowserSheet :show="!!mode" title="选择日期时间" @close="mode = null" @confirm="confirm"
      ><div class="dt-columns">
        <select v-if="mode !== 'time'" v-model.number="year" size="5" aria-label="年份">
          <option v-for="y in years" :key="y" :value="y">{{ y }}</option></select
        ><select v-if="mode !== 'time'" v-model.number="month" size="5" aria-label="月份">
          <option v-for="m in 12" :key="m" :value="m">{{ m }}月</option></select
        ><select v-if="mode !== 'time'" v-model.number="day" size="5" aria-label="日期">
          <option v-for="d in days" :key="d" :value="d">{{ d }}日</option></select
        ><select v-if="mode !== 'date'" v-model.number="hour" size="5" aria-label="小时">
          <option v-for="h in 24" :key="h" :value="h - 1">{{ h - 1 }}时</option></select
        ><select v-if="mode !== 'date'" v-model.number="minute" size="5" aria-label="分钟">
          <option v-for="m in 60" :key="m" :value="m - 1">{{ m - 1 }}分</option>
        </select>
      </div></BrowserSheet
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { computed, reactive, ref, watch } from 'vue';
import BrowserSheet from '../../components/BrowserSheet.vue';
const mode = ref<'date' | 'datetime' | 'time' | null>(null),
  results = reactive({ date: '', datetime: '', time: '' });
const year = ref(2026),
  month = ref(5),
  day = ref(8),
  hour = ref(10),
  minute = ref(30);
const years = Array.from({ length: 16 }, (_, i) => 2020 + i),
  days = computed(() => new Date(year.value, month.value, 0).getDate());
watch(days, (max) => {
  day.value = Math.min(day.value, max);
});
function open(value: 'date' | 'datetime' | 'time') {
  const nums = results[value].match(/\d+/g)?.map(Number) || [];
  year.value = value === 'time' ? 2026 : nums[0] || 2026;
  month.value = value === 'time' ? 5 : nums[1] || 5;
  day.value = value === 'time' ? 8 : nums[2] || 8;
  hour.value = value === 'time' ? (nums[0] ?? 10) : (nums[3] ?? 10);
  minute.value = value === 'time' ? (nums[1] ?? 30) : (nums[4] ?? 30);
  mode.value = value;
}
const pad = (n: number) => String(n).padStart(2, '0');
function confirm() {
  const date = `${year.value}-${pad(month.value)}-${pad(day.value)}`,
    time = `${pad(hour.value)}:${pad(minute.value)}`;
  if (mode.value) results[mode.value] = mode.value === 'date' ? date : mode.value === 'time' ? time : `${date} ${time}`;
  mode.value = null;
}
</script>
<style scoped lang="scss">
.dt-columns {
  display: flex;
  gap: 4px;
}
.dt-columns select {
  flex: 1;
  min-width: 0;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 6px;
  padding: 3px;
  background: var(--m-bg-color-page);
  color: var(--m-text-color-primary);
  font-size: 11px;
}
.dt-columns option {
  padding: 8px 0;
}
</style>
