<template>
  <div class="phone-demo">
    <DemoSection scene-id="notice-bar-theme" title="通知语义"
      ><div class="demo-stack">
        <MNoticeBar v-for="theme in themes" :key="theme" :theme="theme" :content="`${theme} 通知内容`" /></div
    ></DemoSection>
    <DemoSection scene-id="notice-bar-closable" title="关闭与跳转提示"
      ><div class="demo-stack">
        <MNoticeBar :key="restoreKey" content="这条通知可以关闭" closable /><button
          class="demo-action"
          @click="restoreKey++"
        >
          恢复显示</button
        ><MNoticeBar content="查看详情" is-link @click="result = '点击了详情，浏览器不执行路由'" />
      </div>
      <p class="demo-caption" role="status">{{ result }}</p></DemoSection
    >
    <DemoSection scene-id="notice-bar-wrap" title="多行换行"
      ><MNoticeBar
        content="这是一段较长的通知内容，开启 wrapable 后可自然换行，适用于需要完整展示的重要说明。"
        wrapable
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MNoticeBar from '../../../../../packages/maple-uni/components/m-notice-bar/m-notice-bar.vue';
import { ref } from 'vue';
const themes = ['warning', 'primary', 'success', 'danger'] as const;
const restoreKey = ref(0),
  result = ref('点击箭头条查看反馈');
</script>
<style scoped lang="scss">
:deep(.m-notice-bar__right) {
  cursor: pointer;
}
</style>
