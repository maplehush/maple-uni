<template>
  <div class="phone-demo">
    <DemoSection scene-id="stepper-basic" title="基础步进"
      ><BrowserStepper v-model="basic" label="基础步进数值" />
      <p class="demo-caption">当前值：{{ basic }}</p></DemoSection
    >
    <DemoSection scene-id="stepper-limit" title="边界与步长"
      ><BrowserStepper v-model="limit" :min="2" :max="10" :step="2" label="受限步进数值" />
      <p class="demo-caption">范围 2–10，步长 2</p></DemoSection
    >
    <DemoSection scene-id="stepper-variant" title="输入方式"
      ><BrowserStepper v-model="buttonOnly" disable-input label="仅按钮步进" />
      <p class="demo-caption">禁用直接输入；当前组件没有 variant 参数。</p></DemoSection
    >
    <DemoSection scene-id="stepper-disabled" title="禁用状态"
      ><BrowserStepper v-model="disabled" disabled label="禁用步进数值"
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserStepper from '../../components/BrowserStepper.vue';
const basic = ref(1),
  limit = ref(2),
  buttonOnly = ref(3),
  disabled = ref(2);
</script>
