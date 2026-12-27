<template>
  <div class="phone-demo">
    <DemoSection scene-id="page-sheet-basic" title="半屏页面"
      ><button class="demo-action" @click="open(false)">打开半屏页面</button></DemoSection
    >
    <DemoSection scene-id="page-sheet-round" title="圆角抽屉"
      ><button class="demo-action" @click="open(true)">打开圆角抽屉</button></DemoSection
    >
    <BrowserPopup :show="show" title="半屏页面" :round="round" show-handle @close="show = false"
      ><div class="page-sheet-content">
        <p>顶部指示短杠与关闭按钮</p>
        <p v-for="i in 8" :key="i">页面内容 {{ i }}</p>
      </div></BrowserPopup
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserPopup from '../../components/BrowserPopup.vue';
const show = ref(false),
  round = ref(false);
function open(value: boolean) {
  round.value = value;
  show.value = true;
}
</script>
<style scoped lang="scss">
.page-sheet-content {
  height: 240px;
}
</style>
