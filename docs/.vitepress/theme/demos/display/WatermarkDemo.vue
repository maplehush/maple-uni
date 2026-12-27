<template>
  <div class="phone-demo">
    <DemoSection scene-id="watermark-basic" title="基础水印"
      ><MWatermark content="Maple Uni" :columns="2" :rows="3" custom-class="watermark-box"
        ><p>内部资料 · 仅供演示</p>
        <button class="demo-action" @click="result = '水印不会拦截内容点击'">点击内容</button></MWatermark
      ></DemoSection
    >
    <DemoSection scene-id="watermark-multiline" title="多行文案"
      ><MWatermark content="Maple Uni" sub-content="用户 10086" :columns="2" :rows="3" custom-class="watermark-box"
        ><p>主文案与副文案组合</p></MWatermark
      ></DemoSection
    >
    <DemoSection scene-id="watermark-style" title="旋转与透明度"
      ><label class="demo-field"
        >旋转 {{ rotate }}°
        <input v-model.number="rotate" type="range" min="-45" max="45" aria-label="水印旋转角度" /></label
      ><label class="demo-field"
        >透明度 {{ opacity }}
        <input v-model.number="opacity" type="range" min="0.05" max="0.5" step="0.05" aria-label="水印透明度" /></label
      ><MWatermark
        content="自定义水印"
        :rotate="rotate"
        :opacity="opacity"
        :columns="2"
        :rows="3"
        custom-class="watermark-box"
        ><p>通过 Token 跟随深浅色</p></MWatermark
      ></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MWatermark from '../../../../../packages/maple-uni/components/m-watermark/m-watermark.vue';
import { ref } from 'vue';
const rotate = ref(-22),
  opacity = ref(0.14),
  result = ref('点击内容验证水印穿透');
</script>
<style scoped lang="scss">
:deep(.watermark-box) {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 190px;
  background: var(--m-bg-color-page);
  border-radius: 8px;
}
p {
  font-size: 12px;
}
</style>
