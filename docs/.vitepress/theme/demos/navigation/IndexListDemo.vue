<template>
  <div class="phone-demo">
    <DemoSection scene-id="index-list-basic" title="字母索引"
      ><BrowserGroupList :groups="groups" indexed
    /></DemoSection>
    <DemoSection scene-id="index-list-custom" title="自定义分组"
      ><BrowserGroupList :groups="customGroups" indexed
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import BrowserGroupList from '../../components/BrowserGroupList.vue';
const groups = ['A', 'B', 'C', 'D', 'E'].map((index) => ({
  index,
  title: index,
  items: Array.from({ length: 6 }, (_, i) => `${index} 联系人 ${i + 1}`),
}));
const customGroups = ['热门', '城市', '其他'].map((title) => ({
  index: title,
  title: `${title}分组`,
  items: Array.from({ length: 6 }, (_, i) => `${title}项目 ${i + 1}`),
}));
</script>
