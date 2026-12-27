<template>
  <div class="phone-demo">
    <DemoSection scene-id="calendar-single" title="弹窗单选"
      ><button class="demo-cell-btn" @click="open('single')">
        <span>选择单个日期</span><span>{{ single || '尚未选择' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="calendar-range" title="弹窗区间选择" desc="默认标记为开始 / 结束"
      ><button class="demo-cell-btn" @click="open('range')">
        {{ range.length === 2 ? `${range[0]} 至 ${range[1]}` : '选择开始 / 结束日期' }}
      </button></DemoSection
    >
    <DemoSection scene-id="calendar-multiple" title="多选与自定义角标"
      ><button class="demo-cell-btn" @click="open('multiple')">
        {{ multiple.length ? `已选 ${multiple.length} 个日期` : '选择多个日期（含价格与休息日）' }}
      </button></DemoSection
    >
    <DemoSection scene-id="calendar-inline" title="内嵌平铺模式"
      ><BrowserCalendar v-model="inline" :year="2024" :month="2" :formatter="formatter" />
      <p class="demo-caption">已选：{{ inline }}</p></DemoSection
    >
    <BrowserSheet
      :show="!!mode"
      :title="mode === 'range' ? '选择开始 / 结束日期' : mode === 'multiple' ? '选择多个日期' : '选择日期'"
      :confirm-disabled="!canConfirm"
      @close="mode = null"
      @confirm="confirm"
      ><BrowserCalendar
        v-model="draft"
        :type="mode || 'single'"
        :formatter="mode === 'multiple' ? formatter : undefined"
    /></BrowserSheet>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { computed, ref } from 'vue';
import type { MCalendarDay, MCalendarValue } from '../../../../../packages/maple-uni/components/m-calendar/types';
import BrowserCalendar from '../../components/BrowserCalendar.vue';
import BrowserSheet from '../../components/BrowserSheet.vue';
const single = ref(''),
  range = ref<string[]>([]),
  multiple = ref<string[]>([]),
  inline = ref<MCalendarValue>('2024-02-29');
const mode = ref<'single' | 'range' | 'multiple' | null>(null),
  draft = ref<MCalendarValue>('');
const canConfirm = computed(() =>
  mode.value === 'range' ? Array.isArray(draft.value) && draft.value.length === 2 : !!draft.value.length
);
function open(value: 'single' | 'range' | 'multiple') {
  mode.value = value;
  draft.value = value === 'single' ? single.value : value === 'range' ? [...range.value] : [...multiple.value];
}
function confirm() {
  if (!canConfirm.value) return;
  if (mode.value === 'single') single.value = String(draft.value);
  else if (mode.value === 'range') range.value = [...(draft.value as string[])];
  else multiple.value = [...(draft.value as string[])];
  mode.value = null;
}
function formatter(day: MCalendarDay): MCalendarDay {
  if (day.day === 10) {
    day.disabled = true;
    day.bottomInfo = '休';
  } else if (day.day === 14) day.bottomInfo = '¥399';
  else if (day.dateStr === '2024-02-29') day.bottomInfo = '闰日';
  return day;
}
</script>
