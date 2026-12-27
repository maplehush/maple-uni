<template>
  <div class="phone-demo">
    <DemoSection scene-id="picker-basic" title="单列选择"
      ><button class="demo-cell-btn" @click="mode = 'basic'">
        <span>选择城市</span><span>{{ results.basic || '请选择' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="picker-multi" title="多列选择"
      ><button class="demo-cell-btn" @click="mode = 'multi'">
        <span>选择组合</span><span>{{ results.multi || '请选择' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="picker-disabled" title="禁用触发入口"
      ><button class="demo-cell-btn" disabled>禁用选择入口</button>
      <p class="demo-caption">当前 Picker 选项没有 disabled 字段。</p></DemoSection
    >
    <BrowserWheelPicker
      :show="!!mode"
      title="请选择"
      :model-value="[]"
      :columns="mode === 'multi' ? multi : basic"
      @close="mode = null"
      @confirm="confirm"
    />
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { reactive, ref } from 'vue';
import BrowserWheelPicker from '../../components/BrowserWheelPicker.vue';
const mode = ref<'basic' | 'multi' | null>(null),
  results = reactive({ basic: '', multi: '' });
const basic = [
    [
      { label: '杭州', value: 'hz' },
      { label: '上海', value: 'sh' },
      { label: '北京', value: 'bj' },
    ],
  ],
  multi = [
    basic[0],
    [
      { label: '上午', value: 'am' },
      { label: '下午', value: 'pm' },
      { label: '晚上', value: 'night' },
    ],
  ];
function confirm(_values: Array<string | number>, labels: string[]) {
  if (mode.value) results[mode.value] = labels.join(' / ');
  mode.value = null;
}
</script>
