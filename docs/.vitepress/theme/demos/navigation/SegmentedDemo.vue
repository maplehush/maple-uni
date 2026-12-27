<template>
  <div class="phone-demo">
    <DemoSection scene-id="segmented-basic" title="基础滑块"
      ><MSegmented v-model="basic" :options="options" :block="false" />
      <p class="demo-panel">当前值：{{ basic }}</p></DemoSection
    >
    <DemoSection scene-id="segmented-block" title="通栏排列"
      ><MSegmented v-model="block" :options="options" block variant="primary" />
      <p class="demo-panel">当前值：{{ block }}</p></DemoSection
    >
    <DemoSection scene-id="segmented-disabled" title="禁用状态"
      ><MSegmented v-model="disabled" :options="options" disabled />
      <p class="demo-caption">整组禁用：{{ disabled }}</p>
      <MSegmented v-model="partial" :options="partialOptions" />
      <p class="demo-caption">单项禁用：{{ partial }}</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MSegmented from '../../../../../packages/maple-uni/components/m-segmented/m-segmented.vue';
import { ref } from 'vue';
const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
];
const partialOptions = options.map((o) => ({ ...o, disabled: o.value === 'week' }));
const basic = ref('day'),
  block = ref('week'),
  disabled = ref('day'),
  partial = ref('day');
</script>
<style scoped lang="scss">
:deep(.m-segmented__item) {
  cursor: pointer;
}
</style>
