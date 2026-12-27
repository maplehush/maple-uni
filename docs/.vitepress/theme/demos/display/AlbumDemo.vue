<template>
  <div class="phone-demo">
    <DemoSection scene-id="album-single" title="单图展示"
      ><BrowserAlbum :urls="urls.slice(0, 1)" :max-count="1"
    /></DemoSection>
    <DemoSection scene-id="album-grid" title="四图田字格"
      ><BrowserAlbum :urls="urls.slice(0, 4)" :max-count="4"
    /></DemoSection>
    <DemoSection scene-id="album-overflow" title="超出数量"><BrowserAlbum :urls="urls" :max-count="4" /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { withBase } from 'vitepress';
import BrowserAlbum from '../../components/BrowserAlbum.vue';
const urls = Array.from({ length: 7 }, (_, i) => withBase(`/demo/album-${i + 1}.svg`));
</script>
