<template>
  <div class="phone-demo">
    <DemoSection scene-id="notify-theme" title="通知主题"
      ><div class="demo-choices">
        <button v-for="value in themes" :key="value" @click="open(value, 1500)">{{ value }}</button>
      </div></DemoSection
    >
    <DemoSection scene-id="notify-duration" title="展示时长"
      ><div class="demo-choices">
        <button @click="open('primary', 700)">短时 700ms</button
        ><button @click="open('primary', 0)">常驻，手动关闭</button>
      </div></DemoSection
    >
    <div v-if="show" class="feedback-notify" :class="theme" role="status">
      <span>{{ message }}</span
      ><button aria-label="关闭通知" @click="close">×</button>
    </div>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import { useDemoTimers } from '../../composables/useDemoTimers';
const { later, clearAll } = useDemoTimers();
const themes = ['primary', 'success', 'warning', 'danger'] as const;
const theme = ref<(typeof themes)[number]>('primary'),
  show = ref(false),
  message = ref('');
function open(value: typeof theme.value, duration: number) {
  clearAll();
  theme.value = value;
  message.value = `${value} 通知消息`;
  show.value = true;
  if (duration > 0) later(close, duration);
}
function close() {
  show.value = false;
  clearAll();
}
</script>
<style scoped lang="scss">
.feedback-notify {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 45;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 14px;
  background: var(--m-primary-color);
  color: white;
  font-size: 12px;
  animation: notify-in 0.2s ease;
}
.feedback-notify.success {
  background: var(--m-success-color);
}
.feedback-notify.warning {
  background: var(--m-warning-color);
}
.feedback-notify.danger {
  background: var(--m-danger-color);
}
.feedback-notify button {
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 20px;
  cursor: pointer;
}
@keyframes notify-in {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}
</style>
