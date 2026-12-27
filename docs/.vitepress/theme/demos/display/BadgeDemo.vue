<template>
  <div class="phone-demo">
    <DemoSection scene-id="badge-dot" title="小红点"
      ><MBadge dot><span class="badge-anchor">消息</span></MBadge></DemoSection
    >
    <DemoSection scene-id="badge-count" title="数字角标"
      ><MBadge :count="count" :show-zero="showZero"><span class="badge-anchor">通知</span></MBadge>
      <div class="demo-choices badge-controls">
        <button @click="count++">+1</button><button @click="count = 0">清零</button>
      </div>
      <label class="demo-field">显示零值<input v-model="showZero" type="checkbox" aria-label="显示零值" /></label>
      <p class="demo-caption" role="status">当前数字：{{ count }}</p></DemoSection
    >
    <DemoSection scene-id="badge-max" title="封顶数字"
      ><MBadge :count="120" :max-count="99"><span class="badge-anchor">消息</span></MBadge></DemoSection
    >
    <DemoSection scene-id="badge-standalone" title="独立徽标"
      ><div class="demo-buttons">
        <MBadge :count="8" /><MBadge count="NEW" color="var(--m-primary-color)" /><MBadge dot /></div
    ></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MBadge from '../../../../../packages/maple-uni/components/m-badge/m-badge.vue';
import { ref } from 'vue';
const count = ref(6),
  showZero = ref(false);
</script>
<style scoped lang="scss">
.badge-anchor {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  height: 40px;
  border-radius: 8px;
  background: var(--m-bg-color-secondarycontainer);
  font-size: 12px;
  padding: 8px;
}
.badge-controls {
  margin-top: 18px;
}
</style>
