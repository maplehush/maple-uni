<template>
  <div class="phone-demo">
    <DemoSection scene-id="overlay-basic" title="基础遮罩"
      ><button class="demo-action" @click="mode = 'basic'">显示基础遮罩</button></DemoSection
    >
    <DemoSection scene-id="overlay-blur" title="毛玻璃遮罩"
      ><button class="demo-action" @click="mode = 'blur'">显示模糊遮罩</button></DemoSection
    >
    <DemoSection scene-id="overlay-content" title="嵌入内容"
      ><button class="demo-action" @click="mode = 'content'">显示内容卡片</button></DemoSection
    >
    <BrowserPopup
      :show="!!mode"
      :title="mode === 'content' ? '内容卡片' : '遮罩演示'"
      placement="center"
      :transparent="mode !== 'content'"
      :closable="mode === 'content'"
      :blur="mode === 'blur'"
      @close="mode = null"
      ><div v-if="mode === 'content'">
        <p>卡片内容不触发遮罩关闭。</p>
        <button class="demo-action" @click="mode = null">关闭卡片</button>
      </div>
      <button v-else class="overlay-hint" @click="mode = null">点击遮罩关闭</button></BrowserPopup
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserPopup from '../../components/BrowserPopup.vue';
const mode = ref<'basic' | 'blur' | 'content' | null>(null);
</script>
<style scoped lang="scss">
.overlay-hint {
  display: block;
  width: 100%;
  border: 0;
  background: transparent;
  color: white;
  text-align: center;
  font-size: 13px;
  cursor: pointer;
}
</style>
