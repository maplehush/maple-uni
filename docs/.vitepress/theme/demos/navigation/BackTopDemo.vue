<template>
  <div class="phone-demo">
    <DemoSection scene-id="back-top-theme" title="主题"
      ><div class="backtop-static">
        <MBackTop
          :scroll-top="200"
          :fixed="false"
          :auto-back-top="false"
          right="auto"
          bottom="auto"
          custom-style="position: relative"
          @click="result = '点击了主色回顶'"
        /><MBackTop
          :scroll-top="200"
          :fixed="false"
          :auto-back-top="false"
          theme="light"
          right="auto"
          bottom="auto"
          custom-style="position: relative"
          @click="result = '点击了白卡回顶'"
        /></div
    ></DemoSection>
    <DemoSection scene-id="back-top-shape" title="形状"
      ><div class="backtop-static">
        <MBackTop
          :scroll-top="200"
          :fixed="false"
          :auto-back-top="false"
          right="auto"
          bottom="auto"
          custom-style="position: relative"
        /><MBackTop
          :scroll-top="200"
          :fixed="false"
          :auto-back-top="false"
          text="顶部"
          right="auto"
          bottom="auto"
          custom-style="position: relative"
        /></div
    ></DemoSection>
    <DemoSection scene-id="back-top-scroll" title="局部滚动回顶"
      ><p class="demo-caption" role="status">已滚动 {{ Math.round(top) }}px，达到 120px 显示回顶</p>
      <div class="backtop-wrap">
        <div
          ref="scroll"
          class="demo-local-scroll backtop-scroll"
          tabindex="0"
          aria-label="回顶滚动区"
          @scroll="top = ($event.target as HTMLElement).scrollTop"
        >
          <div v-for="i in 20" :key="i" class="demo-list-row">回顶列表 {{ i }}</div>
        </div>
        <MBackTop
          :scroll-top="top"
          :visibility-height="120"
          :fixed="false"
          :auto-back-top="false"
          right="12px"
          bottom="12px"
          aria-label="返回局部顶部"
          role="button"
          tabindex="0"
          @click="toTop"
          @keydown.enter.prevent="toTop"
        /></div
    ></DemoSection>
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MBackTop from '../../../../../packages/maple-uni/components/m-back-top/m-back-top.vue';
import { ref } from 'vue';
const top = ref(0);
const scroll = ref<HTMLElement>();
const result = ref('滚动局部列表体验回顶');
function toTop() {
  scroll.value?.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  result.value = '已返回局部顶部';
}
</script>
<style scoped lang="scss">
.backtop-static {
  display: flex;
  gap: 18px;
  align-items: center;
}
.backtop-wrap {
  position: relative;
}
.backtop-scroll {
  height: 280px;
}
</style>
