<template>
  <div class="phone-demo">
    <DemoSection scene-id="loading-theme" title="加载风格"
      ><div class="demo-control-row">
        <div class="demo-size-item"><MLoading size="24px" /><span>组件环形</span></div>
        <div class="demo-size-item">
          <span class="aurora" role="img" aria-label="极光加载演示" /><span>极光 · 浏览器补充</span>
        </div>
      </div>
      <p class="demo-caption">当前组件没有 theme 参数；极光为纯 CSS 演示。</p></DemoSection
    >
    <DemoSection scene-id="loading-size" title="尺寸规格"
      ><div class="demo-control-row">
        <div v-for="size in [16, 24, 32]" :key="size" class="demo-size-item">
          <MLoading :size="`${size}px`" /><span>{{ size * 2 }}rpx</span>
        </div>
      </div></DemoSection
    >
    <DemoSection scene-id="loading-layout" title="文案方向"
      ><div class="demo-control-row">
        <MLoading text="水平加载" size="20px" /><MLoading text="垂直加载" vertical size="20px" /></div
    ></DemoSection>
    <DemoSection scene-id="loading-color" title="自定义颜色"
      ><label class="demo-field">指示器颜色 <input v-model="color" type="color" aria-label="指示器颜色" /></label
      ><MLoading :color="color" size="24px" text="加载中"
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MLoading from '../../../../../packages/maple-uni/components/m-loading/m-loading.vue';
import { ref } from 'vue';
const color = ref('#722ed1');
</script>
<style scoped lang="scss">
.aurora {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent, var(--m-primary-color));
  animation: aurora-spin 0.9s linear infinite;
  mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 0);
}
@keyframes aurora-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
