<template>
  <div class="phone-demo">
    <DemoSection scene-id="sticky-basic" title="基础吸顶"
      ><p class="demo-caption" role="status">{{ basicTop >= 60 ? '已吸顶' : '未吸顶' }}</p>
      <div
        class="demo-local-scroll sticky-scroll"
        tabindex="0"
        aria-label="基础吸顶滚动区"
        @scroll="basicTop = ($event.target as HTMLElement).scrollTop"
      >
        <div class="sticky-intro">向上滚动观察吸顶</div>
        <div class="sticky-bar">基础吸顶 · top 0</div>
        <div v-for="i in 12" :key="i" class="demo-list-row">列表项目 {{ i }}</div>
      </div></DemoSection
    >
    <DemoSection scene-id="sticky-offset" title="顶部偏移"
      ><p class="demo-caption" role="status">{{ offsetTop >= 44 ? '已吸顶 · 偏移 16px' : '未吸顶' }}</p>
      <div
        class="demo-local-scroll sticky-scroll"
        tabindex="0"
        aria-label="偏移吸顶滚动区"
        @scroll="offsetTop = ($event.target as HTMLElement).scrollTop"
      >
        <div class="sticky-intro">向上滚动观察顶部留白</div>
        <div class="sticky-bar offset">偏移吸顶 · top 16px</div>
        <div v-for="i in 12" :key="i" class="demo-list-row">列表项目 {{ i }}</div>
      </div></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
const basicTop = ref(0),
  offsetTop = ref(0);
</script>
<style scoped lang="scss">
.sticky-scroll {
  height: 260px;
}
.sticky-intro {
  height: 60px;
  padding: 18px 10px;
  font-size: 12px;
}
.sticky-bar {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 12px;
  background: var(--m-primary-color);
  color: white;
}
.sticky-bar.offset {
  top: 16px;
}
</style>
