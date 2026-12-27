<template>
  <div class="phone-demo">
    <DemoSection scene-id="textarea-basic" title="多行输入"
      ><BrowserField v-model="basic" label="基础多行输入" multiline placeholder="请输入内容"
    /></DemoSection>
    <DemoSection scene-id="textarea-count" title="字数统计"
      ><BrowserField v-model="count" label="字数统计输入" multiline indicator :maxlength="50"
    /></DemoSection>
    <DemoSection scene-id="textarea-autosize" title="自动增高"
      ><BrowserField v-model="auto" label="自动增高输入" multiline auto-height placeholder="换行或输入长文本观察高度"
    /></DemoSection>
    <DemoSection scene-id="textarea-disabled" title="禁用状态"
      ><BrowserField v-model="disabled" label="禁用多行输入" multiline disabled
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserField from '../../components/BrowserField.vue';
const basic = ref(''),
  count = ref('Maple Uni'),
  auto = ref(''),
  disabled = ref('当前内容不可编辑');
</script>
