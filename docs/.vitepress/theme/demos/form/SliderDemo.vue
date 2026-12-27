<template>
  <div class="phone-demo">
    <DemoSection scene-id="slider-basic" title="基础滑块"
      ><BrowserSlider v-model="basic" label="基础滑块"
    /></DemoSection>
    <DemoSection scene-id="slider-step" title="步长"
      ><BrowserSlider v-model="step" label="步长滑块" :step="10"
    /></DemoSection>
    <DemoSection scene-id="slider-tooltip" title="悬浮气泡"
      ><BrowserSlider v-model="tooltip" label="气泡滑块" tooltip="always" />
      <p class="demo-caption">数值气泡绝对定位，不改变轨道布局。</p></DemoSection
    >
    <DemoSection scene-id="slider-disabled" title="禁用状态"
      ><BrowserSlider v-model="disabled" label="禁用滑块" disabled
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserSlider from '../../components/BrowserSlider.vue';
const basic = ref(30),
  step = ref(40),
  tooltip = ref(65),
  disabled = ref(40);
</script>
