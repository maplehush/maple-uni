<template>
  <div class="phone-demo">
    <DemoSection scene-id="upload-basic" title="添加与删除"><BrowserUpload /></DemoSection>
    <DemoSection scene-id="upload-status" title="文件状态"><BrowserUpload statuses /></DemoSection>
    <DemoSection scene-id="upload-limit" title="数量限制"><BrowserUpload :max-count="2" /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import BrowserUpload from '../../components/BrowserUpload.vue';
</script>
