<template>
  <div class="phone-demo">
    <DemoSection scene-id="divider-basic" title="实线与虚线"><MDivider /><MDivider dashed /></DemoSection>
    <DemoSection scene-id="divider-content" title="文案对齐"
      ><MDivider v-for="align in aligns" :key="align" :align="align" :content="align"
    /></DemoSection>
    <DemoSection scene-id="divider-vertical" title="垂直分割线"
      ><div class="demo-control-row vertical-row">
        <span>详情</span><MDivider direction="vertical" /><span>评论</span><MDivider direction="vertical" dashed /><span
          >分享</span
        >
      </div></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MDivider from '../../../../../packages/maple-uni/components/m-divider/m-divider.vue';
const aligns = ['left', 'center', 'right'] as const;
</script>
<style scoped lang="scss">
.vertical-row {
  gap: 0;
}
</style>
