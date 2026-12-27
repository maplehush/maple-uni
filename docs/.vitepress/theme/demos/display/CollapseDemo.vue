<template>
  <div class="phone-demo">
    <DemoSection scene-id="collapse-basic" title="多项展开"
      ><BrowserCollapse v-model="basic" :items="items" />
      <p class="demo-caption" role="status">
        已展开：{{ Array.isArray(basic) && basic.length ? basic.join(', ') : '无' }}
      </p></DemoSection
    >
    <DemoSection scene-id="collapse-accordion" title="手风琴"
      ><BrowserCollapse v-model="accordion" :items="items" accordion />
      <p class="demo-caption" role="status">当前展开：{{ accordion || '无' }}</p></DemoSection
    >
    <DemoSection scene-id="collapse-disabled" title="禁用面板"
      ><BrowserCollapse v-model="disabled" :items="disabledItems"
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserCollapse from '../../components/BrowserCollapse.vue';
const basic = ref<string | string[]>(['one']),
  accordion = ref<string | string[]>('one'),
  disabled = ref<string | string[]>([]);
const items = [
  { name: 'one', title: '第一项', value: '查看详情', content: '这里是第一项的详细内容，可与其他面板同时展开。' },
  { name: 'two', title: '第二项', value: '展开说明', content: '这里是第二项的说明内容。' },
];
const disabledItems = [
  { name: 'disabled', title: '禁用面板', value: '暂不可用', content: '禁用面板内容', disabled: true },
  { name: 'enabled', title: '可用面板', content: '此面板可以正常展开。' },
];
</script>
