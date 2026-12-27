<template>
  <div class="phone-demo">
    <DemoSection scene-id="floating-panel-basic" title="拖拽面板"
      ><BrowserFloatingPanel v-model="basic" />
      <p class="demo-caption">拖动顶部把手；当前 {{ basic }}px</p></DemoSection
    >
    <DemoSection scene-id="floating-panel-anchors" title="多档吸附"
      ><div class="demo-choices">
        <button v-for="height in [80, 160, 260]" :key="height" @click="selected = height">{{ height }}px</button>
      </div>
      <BrowserFloatingPanel v-model="selected" />
      <p class="demo-caption" role="status">当前档位：{{ selected }}px</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserFloatingPanel from '../../components/BrowserFloatingPanel.vue';
const basic = ref(120),
  selected = ref(160);
</script>
