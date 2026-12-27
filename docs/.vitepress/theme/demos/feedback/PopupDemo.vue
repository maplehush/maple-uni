<template>
  <div class="phone-demo">
    <DemoSection scene-id="popup-placement" title="弹出位置"
      ><div class="demo-choices">
        <button v-for="pos in placements" :key="pos" @click="openPopup(pos, false, false)">{{ pos }}</button>
      </div></DemoSection
    >
    <DemoSection scene-id="popup-round" title="圆角弹层"
      ><button class="demo-action" @click="openPopup('bottom', true, false)">底部圆角弹出层</button></DemoSection
    >
    <DemoSection scene-id="popup-closable" title="标题与关闭按钮"
      ><button class="demo-action" @click="openPopup('bottom', true, true)">打开带标题弹层</button></DemoSection
    >
    <DemoSection scene-id="popup-poster" title="透明海报"
      ><button class="demo-action" @click="posterVisible = true">打开活动海报弹层</button></DemoSection
    >
    <BrowserPopup
      :show="visible"
      :title="closable ? '弹层标题' : '位置演示'"
      :placement="placement"
      :round="round"
      :closable="closable"
      @close="visible = false"
      ><p>当前位置：{{ placement }}，点击遮罩即可关闭。</p></BrowserPopup
    >
    <BrowserPopup
      :show="posterVisible"
      title="活动海报"
      placement="center"
      transparent
      close-btn-position="bottom-center"
      @close="posterVisible = false"
      ><div class="popup-poster-card">
        <strong>maple-uni 活动海报</strong>
        <p>透明背景居中卡片，底部自带圆形关闭钮</p>
      </div></BrowserPopup
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserPopup from '../../components/BrowserPopup.vue';
const placements = ['bottom', 'center', 'top', 'left', 'right'] as const;
const visible = ref(false),
  placement = ref<(typeof placements)[number]>('bottom'),
  round = ref(false),
  closable = ref(false),
  posterVisible = ref(false);
function openPopup(pos: typeof placement.value, isRound: boolean, hasClose: boolean) {
  placement.value = pos;
  round.value = isRound;
  closable.value = hasClose;
  visible.value = true;
}
</script>
<style scoped lang="scss">
.popup-poster-card {
  padding: 36px 20px;
  border-radius: 16px;
  background: linear-gradient(145deg, var(--m-primary-color), #7c3aed);
  color: white;
  text-align: center;
  min-height: 230px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.popup-poster-card strong {
  font-size: 22px;
}
.popup-poster-card p {
  font-size: 12px;
  line-height: 1.7;
}
</style>
