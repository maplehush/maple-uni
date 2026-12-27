<template>
  <div class="phone-demo">
    <DemoSection scene-id="popover-placement" title="气泡方位"
      ><div class="demo-choices">
        <button v-for="value in placements" :key="value" :aria-pressed="placement === value" @click="placement = value">
          {{ value }}
        </button>
      </div>
      <BrowserPopover label="打开方位气泡" :placement="placement"
    /></DemoSection>
    <DemoSection scene-id="popover-theme" title="明暗质感"
      ><div class="demo-choices">
        <button @click="theme = 'dark'">dark</button><button @click="theme = 'light'">light</button>
      </div>
      <BrowserPopover label="打开主题气泡" :theme="theme"
    /></DemoSection>
    <DemoSection scene-id="popover-actions" title="图标操作菜单"
      ><BrowserPopover label="打开操作气泡" :actions="actions" @select="result = `已选择：${$event}`" />
      <p class="demo-caption" role="status">{{ result }}</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserPopover from '../../components/BrowserPopover.vue';
const placements = ['top', 'bottom', 'left', 'right'] as const;
const placement = ref<(typeof placements)[number]>('bottom'),
  theme = ref<'dark' | 'light'>('dark'),
  result = ref('点击操作后回显');
const actions = [
  { label: '复制', icon: 'copy' },
  { label: '收藏', icon: 'star' },
  { label: '不可用', icon: 'lock', disabled: true },
];
</script>
