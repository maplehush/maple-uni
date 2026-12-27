<template>
  <div class="phone-demo">
    <DemoSection scene-id="tabs-basic" title="基础均分"
      ><BrowserTabs v-model="basic" :options="options" label="基础标签页"
    /></DemoSection>
    <DemoSection scene-id="tabs-scrollable" title="横向滚动"
      ><BrowserTabs v-model="scrollable" :options="many" scrollable label="滚动标签页"
    /></DemoSection>
    <DemoSection scene-id="tabs-variant" title="胶囊形态"
      ><BrowserTabs v-model="pill" :options="options" variant="pill" label="胶囊标签页"
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserTabs from '../../components/BrowserTabs.vue';
const options = [
  { label: '推荐', value: 'recommend' },
  { label: '关注', value: 'following' },
  { label: '最新', value: 'latest' },
];
const many = Array.from({ length: 10 }, (_, i) => ({ label: `标签 ${i + 1}`, value: i }));
const basic = ref<string | number>('recommend'),
  scrollable = ref<string | number>(0),
  pill = ref<string | number>('recommend');
</script>
