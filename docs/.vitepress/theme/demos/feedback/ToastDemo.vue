<template>
  <div class="phone-demo">
    <DemoSection scene-id="toast-position" title="提示位置"
      ><div class="demo-choices">
        <button @click="open('info', 'top', '顶部轻提示')">顶部白卡</button
        ><button @click="open('info', 'center', '居中轻提示')">居中磨砂</button>
      </div></DemoSection
    >
    <DemoSection scene-id="toast-theme" title="语义提示"
      ><div class="demo-choices">
        <button v-for="value in themes" :key="value" @click="open(value, 'top', `${value} 提示`)">{{ value }}</button>
      </div></DemoSection
    >
    <DemoSection scene-id="toast-loading" title="加载反馈"
      ><button class="demo-action" @click="loading">模拟加载</button>
      <p class="demo-caption">1.5 秒后显示完成结果，并自动关闭。</p></DemoSection
    >
    <div v-if="show" class="feedback-toast-host" :class="position" role="status">
      <div class="feedback-toast" :class="position">
        <MIcon :name="icons[theme]" size="22px" :spin="theme === 'loading'" aria-hidden="true" /><span>{{
          title
        }}</span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import { ref } from 'vue';
import { useDemoTimers } from '../../composables/useDemoTimers';
const { later, clearAll } = useDemoTimers();
const show = ref(false),
  position = ref<'top' | 'center'>('top'),
  theme = ref<'info' | 'success' | 'warning' | 'error' | 'loading'>('info'),
  title = ref('');
const themes = ['info', 'success', 'warning', 'error'] as const;
const icons = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  error: 'circle-x',
  loading: 'loader-circle',
};
function open(next: typeof theme.value, pos: typeof position.value, text: string, duration = 1500) {
  clearAll();
  theme.value = next;
  position.value = pos;
  title.value = text;
  show.value = true;
  if (duration > 0)
    later(() => {
      show.value = false;
    }, duration);
}
function loading() {
  open('loading', 'center', '加载中...', 0);
  later(() => open('success', 'center', '加载完成', 900), 1500);
}
</script>
<style scoped lang="scss">
.feedback-toast-host {
  position: fixed;
  inset: 0;
  z-index: 45;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
  padding: 16px;
}
.feedback-toast-host.top {
  align-items: flex-start;
}
.feedback-toast {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 12px;
  box-shadow: 0 6px 20px rgb(0 0 0 / 15%);
}
.feedback-toast.top {
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  border: 1px solid var(--m-border-level-1-color);
}
.feedback-toast.center {
  flex-direction: column;
  background: rgb(24 24 28 / 88%);
  backdrop-filter: blur(8px);
  color: white;
  min-width: 100px;
  padding: 20px 18px;
}
</style>
