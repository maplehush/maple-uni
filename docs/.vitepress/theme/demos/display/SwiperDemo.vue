<template>
  <div class="phone-demo">
    <DemoSection scene-id="swiper-basic" title="基础自动轮播"
      ><label class="demo-field">自动轮播<input v-model="autoplay" type="checkbox" aria-label="自动轮播" /></label
      ><BrowserSwiper :urls="urls" :autoplay="autoplay" @select="result = `点击了第 ${$event + 1} 张`"
    /></DemoSection>
    <DemoSection scene-id="swiper-indicator" title="指示器"
      ><div class="demo-choices">
        <button v-for="value in indicators" :key="value" :aria-pressed="indicator === value" @click="indicator = value">
          {{ value }}
        </button>
      </div>
      <BrowserSwiper :urls="urls" :indicator="indicator" @select="result = `点击了第 ${$event + 1} 张`"
    /></DemoSection>
    <DemoSection scene-id="swiper-card" title="露边卡片"
      ><p class="demo-caption">浏览器补充效果，当前原生组件不提供 card 参数。</p>
      <BrowserSwiper :urls="urls" card @select="result = `点击了第 ${$event + 1} 张`"
    /></DemoSection>
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import { withBase } from 'vitepress';
import BrowserSwiper from '../../components/BrowserSwiper.vue';
const urls = [1, 2, 3].map((i) => withBase(`/demo/album-${i}.svg`));
const autoplay = ref(true),
  indicator = ref<'dots' | 'bars' | 'fraction'>('dots'),
  result = ref('点击轮播图片查看反馈');
const indicators = ['dots', 'bars', 'fraction'] as const;
</script>
