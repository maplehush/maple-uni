<template>
  <div class="phone-demo">
    <DemoSection scene-id="cp-theme" title="深浅色切换">
      <label class="demo-field">局部深色 <input v-model="dark" type="checkbox" aria-label="局部深色" /></label>
      <MConfigProvider :theme="dark ? 'dark' : 'light'" custom-class="provider-preview">
        <p>仅此区域使用{{ dark ? '深色' : '浅色' }}主题</p>
        <MButton color="primary">局部按钮</MButton>
      </MConfigProvider>
    </DemoSection>
    <DemoSection scene-id="cp-vars" title="局部主题色覆写">
      <label class="demo-field">局部主色 <input v-model="color" type="color" aria-label="局部主色" /></label>
      <MConfigProvider :theme-vars="{ primaryColor: color }" custom-class="provider-preview"
        ><MButton color="primary">局部主色</MButton></MConfigProvider
      >
      <p class="demo-caption">外部按钮跟随站点主题</p>
      <MButton color="primary">外部主色</MButton>
    </DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import MConfigProvider from '../../../../../packages/maple-uni/components/m-config-provider/m-config-provider.vue';
import MButton from '../../../../../packages/maple-uni/components/m-button/m-button.vue';
const dark = ref(false);
const color = ref('#722ed1');
</script>
<style scoped lang="scss">
:deep(.provider-preview) {
  display: block;
  min-height: 0;
  padding: 16px;
  border-radius: 10px;
  margin: 10px 0;
}
p {
  margin: 0 0 10px;
}
</style>
