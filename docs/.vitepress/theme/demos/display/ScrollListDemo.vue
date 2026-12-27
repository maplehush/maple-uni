<template>
  <div class="phone-demo">
    <DemoSection scene-id="scroll-list-vertical" title="纵向滚动（默认）" desc="默认 vertical，不渲染底部指示条"
      ><div class="demo-local-scroll sl-vertical" tabindex="0" aria-label="纵向列表滚动区">
        <div v-for="n in 8" :key="n" class="demo-list-row">纵向列表条目 #{{ n }}</div>
      </div></DemoSection
    >
    <DemoSection scene-id="scroll-list-horizontal" title="横向滚动与指示条"
      ><div ref="hScrollRef" class="sl-horizontal" tabindex="0" aria-label="横向卡片滚动区" @scroll="onHScroll">
        <div v-for="n in 8" :key="n" class="sl-h-card">卡片 {{ n }}</div>
      </div>
      <div class="sl-track"><div class="sl-thumb" :style="{ transform: `translateX(${indicatorOffset}px)` }" /></div
    ></DemoSection>
    <DemoSection scene-id="scroll-list-no-indicator" title="隐藏指示条"
      ><div class="sl-horizontal" tabindex="0" aria-label="无指示条横向滚动区">
        <div v-for="tag in ['推荐', '科技', '设计', '效率', '开源', '摄影']" :key="tag" class="sl-pill">{{ tag }}</div>
      </div></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
const hScrollRef = ref<HTMLElement | null>(null);
const indicatorOffset = ref(0);
function onHScroll() {
  const el = hScrollRef.value;
  if (!el) return;
  const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
  const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
  indicatorOffset.value = Math.round(ratio * 24);
}
</script>
<style scoped lang="scss">
.sl-vertical {
  height: 200px;
}
.sl-horizontal {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
}
.sl-h-card {
  flex: 0 0 110px;
  height: 100px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: rgb(var(--m-primary-rgb) / 10%);
  color: var(--m-primary-color);
}
.sl-track {
  width: 48px;
  height: 4px;
  margin: 12px auto 0;
  background: var(--m-bg-color-secondarycontainer);
  border-radius: 4px;
}
.sl-thumb {
  width: 24px;
  height: 4px;
  border-radius: 4px;
  background: var(--m-primary-color);
}
.sl-pill {
  flex-shrink: 0;
  padding: 8px 16px;
  border-radius: 99px;
  background: var(--m-bg-color-secondarycontainer);
  font-size: 12px;
}
</style>
