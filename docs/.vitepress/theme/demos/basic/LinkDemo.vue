<template>
  <div class="phone-demo">
    <DemoSection scene-id="link-color" title="语义颜色"
      ><div class="demo-buttons">
        <MLink
          v-for="theme in themes"
          :key="theme"
          :theme="theme"
          :content="theme"
          role="link"
          tabindex="0"
          @click="navigate"
          @keydown.enter.prevent="navigate"
        /></div
    ></DemoSection>
    <DemoSection scene-id="link-underline" title="下划线"
      ><div class="demo-buttons">
        <MLink content="普通链接" @click="navigate" role="link" tabindex="0" @keydown.enter.prevent="navigate" /><MLink
          content="下划线链接"
          underline
          @click="navigate"
          role="link"
          tabindex="0"
          @keydown.enter.prevent="navigate"
        /></div
    ></DemoSection>
    <DemoSection scene-id="link-icon" title="前置图标"
      ><MLink
        content="查看详情"
        prefix-icon="external-link"
        @click="navigate"
        role="link"
        tabindex="0"
        @keydown.enter.prevent="navigate"
    /></DemoSection>
    <DemoSection scene-id="link-disabled" title="禁用状态"
      ><MLink content="禁用链接" disabled role="link" aria-disabled="true" @click="navigate"
    /></DemoSection>
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MLink from '../../../../../packages/maple-uni/components/m-link/m-link.vue';
import { ref } from 'vue';
import type { MLinkTheme } from '../../../../../packages/maple-uni/components/m-link/m-link.vue';
const themes: MLinkTheme[] = ['primary', 'default', 'success', 'warning', 'danger'];
const result = ref('点击链接查看拟跳转路径');
function navigate() {
  result.value = '拟跳转：/pages/detail/index（浏览器不执行原生路由）';
}
</script>
<style scoped lang="scss">
:deep(.m-link:not(.m-link--disabled)) {
  cursor: pointer;
}
</style>
