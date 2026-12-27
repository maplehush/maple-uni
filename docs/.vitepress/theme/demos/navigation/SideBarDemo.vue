<template>
  <div class="phone-demo">
    <DemoSection scene-id="side-bar-basic" title="菜单联动"><BrowserGroupList :groups="groups" /></DemoSection>
    <DemoSection scene-id="side-bar-badge" title="徽标与红点"><BrowserGroupList :groups="groups" badge /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import BrowserGroupList from '../../components/BrowserGroupList.vue';
const groups = ['推荐', '数码', '家居', '图书'].map((title, i) => ({
  index: String(i + 1),
  title,
  items: Array.from({ length: 6 }, (_, j) => `${title}项目 ${j + 1}`),
}));
</script>
