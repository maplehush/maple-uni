<template>
  <div class="phone-demo">
    <DemoSection scene-id="image-basic" title="基础与圆角"
      ><div class="demo-stack">
        <BrowserImage :src="urls[0]" alt="基础圆角示例" />
        <div class="round-image"><BrowserImage :src="urls[1]" round height="80px" alt="圆形示例" /></div></div
    ></DemoSection>
    <DemoSection scene-id="image-mode" title="裁剪模式"
      ><div class="demo-stack">
        <div v-for="mode in modes" :key="mode">
          <p class="demo-caption">{{ mode }}</p>
          <BrowserImage :src="urls[0]" :mode="mode" height="90px" :alt="mode" />
        </div></div
    ></DemoSection>
    <DemoSection scene-id="image-status" title="加载与失败"
      ><div class="demo-choices">
        <button
          v-for="value in statuses"
          :key="value.value"
          :aria-pressed="status === value.value"
          @click="status = value.value"
        >
          {{ value.label }}
        </button>
      </div>
      <BrowserImage :src="urls[2]" :simulated="status" alt="图片状态演示"
    /></DemoSection>
    <DemoSection scene-id="image-preview" title="屏内预览"><BrowserAlbum :urls="urls" :max-count="3" /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import { withBase } from 'vitepress';
import BrowserImage from '../../components/BrowserImage.vue';
import BrowserAlbum from '../../components/BrowserAlbum.vue';
const urls = [1, 2, 3].map((i) => withBase(`/demo/album-${i}.svg`));
const modes = ['aspectFill', 'aspectFit', 'widthFix'] as const;
const status = ref<'loading' | 'error' | 'loaded'>('loading');
const statuses = [
  { value: 'loading' as const, label: '模拟加载中' },
  { value: 'error' as const, label: '模拟失败' },
  { value: 'loaded' as const, label: '显示图片' },
];
</script>
<style scoped lang="scss">
.round-image {
  width: 80px;
}
</style>
