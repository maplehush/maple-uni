<template>
  <div class="phone-demo">
    <DemoSection scene-id="progress-line" title="线形进度条"
      ><MProgress :percentage="percent" stroke-width="7px" />
      <div class="demo-choices progress-controls">
        <button @click="step(-10)">-10%</button><button @click="percent = 65">重置</button
        ><button @click="step(10)">+10%</button>
      </div></DemoSection
    >
    <DemoSection scene-id="progress-status" title="语义状态"
      ><div class="demo-stack">
        <MProgress
          v-for="item in statusList"
          :key="item.key"
          :percentage="item.value"
          :status="item.key"
          stroke-width="7px"
        /></div
    ></DemoSection>
    <DemoSection scene-id="progress-circle" title="环形进度条"
      ><div class="progress-circles">
        <MProgress :percentage="percent" type="circle" size="62px" stroke-width="5px" /><MProgress
          :percentage="100"
          type="circle"
          status="success"
          size="62px"
          stroke-width="5px"
        /><MProgress :percentage="32" type="circle" status="danger" size="62px" stroke-width="5px" />
      </div>
      <div class="demo-choices progress-controls">
        <button @click="step(-10)">-10%</button><button @click="percent = 65">重置</button
        ><button @click="step(10)">+10%</button>
      </div></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MProgress from '../../../../../packages/maple-uni/components/m-progress/m-progress.vue';
import { ref } from 'vue';
const percent = ref(65);
const statusList = [
  { key: 'normal' as const, value: 50 },
  { key: 'success' as const, value: 100 },
  { key: 'warning' as const, value: 75 },
  { key: 'danger' as const, value: 30 },
];
function step(delta: number) {
  percent.value = Math.min(100, Math.max(0, percent.value + delta));
}
</script>
<style scoped lang="scss">
.progress-controls {
  margin-top: 16px;
}
.progress-circles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
</style>
