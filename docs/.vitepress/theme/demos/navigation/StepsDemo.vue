<template>
  <div class="phone-demo">
    <DemoSection scene-id="steps-horizontal" title="水平步骤"
      ><MSteps v-model:current="horizontal" clickable
        ><MStepItem v-for="(label, i) in labels" :key="label" :index="i" :title="label"
      /></MSteps>
      <div class="demo-choices step-controls">
        <button :disabled="horizontal <= 0" @click="horizontal--">上一步</button
        ><button :disabled="horizontal >= 2" @click="horizontal++">下一步</button>
      </div>
      <p class="demo-caption">当前步骤：{{ horizontal + 1 }}</p></DemoSection
    >
    <DemoSection scene-id="steps-vertical" title="垂直步骤"
      ><MSteps v-model:current="vertical" direction="vertical" clickable
        ><MStepItem v-for="(label, i) in labels" :key="label" :index="i" :title="label" description="步骤说明"
      /></MSteps>
      <div class="demo-choices">
        <button :disabled="vertical <= 0" @click="vertical--">上一步</button
        ><button :disabled="vertical >= 2" @click="vertical++">下一步</button>
      </div></DemoSection
    >
    <DemoSection scene-id="steps-status" title="错误状态"
      ><MSteps :current="1" :status="error ? 'error' : 'process'"
        ><MStepItem v-for="(label, i) in labels" :key="label" :index="i" :title="label" /></MSteps
      ><button class="demo-action" @click="error = !error">
        {{ error ? '重试当前步骤' : '模拟错误' }}
      </button></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MSteps from '../../../../../packages/maple-uni/components/m-steps/m-steps.vue';
import MStepItem from '../../../../../packages/maple-uni/components/m-step-item/m-step-item.vue';
import { ref } from 'vue';
const horizontal = ref(0),
  vertical = ref(0),
  error = ref(true);
const labels = ['提交', '处理', '完成'];
</script>
<style scoped lang="scss">
.step-controls {
  margin-top: 16px;
}
</style>
