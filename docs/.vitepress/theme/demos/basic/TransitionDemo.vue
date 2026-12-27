<template>
  <div class="phone-demo">
    <DemoSection scene-id="transition-presets" title="标准过渡"
      ><div class="preset-grid">
        <button v-for="value in names" :key="value" :aria-pressed="name === value" @click="replay(value)">
          {{ value }}
        </button>
      </div>
      <label class="demo-field">显示舞台 <input v-model="show" type="checkbox" aria-label="显示舞台" /></label>
      <div class="transition-preview">
        <MTransition
          :key="replayKey"
          :show="show"
          :name="name"
          @after-enter="result = `入场完成：${name}`"
          @after-leave="result = '舞台已隐藏'"
          ><div class="transition-tile">{{ name }}</div></MTransition
        >
      </div></DemoSection
    >
    <DemoSection scene-id="transition-duration" title="自定义时长"
      ><label class="demo-field"
        >时长 {{ duration }}ms
        <input v-model.number="duration" type="range" min="100" max="1500" step="100" aria-label="过渡时长" /></label
      ><button class="demo-action" @click="replayDuration">重播自定义时长</button>
      <div class="transition-preview">
        <MTransition :key="durationKey" :show="durationShow" name="fade-up" :duration="duration"
          ><div class="transition-tile">{{ duration }}ms</div></MTransition
        >
      </div></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MTransition from '../../../../../packages/maple-uni/components/m-transition/m-transition.vue';
import { onBeforeUnmount, ref } from 'vue';
import type { MTransitionName } from '../../../../../packages/maple-uni/components/m-transition/types';
const names: MTransitionName[] = [
  'fade',
  'fade-up',
  'fade-down',
  'zoom',
  'dialog-bounce',
  'slide-up',
  'slide-down',
  'slide-left',
  'slide-right',
];
const name = ref<MTransitionName>('fade'),
  show = ref(true),
  replayKey = ref(0),
  duration = ref(600),
  durationShow = ref(true),
  durationKey = ref(0),
  result = ref('点击预设重播入场');
let timer: ReturnType<typeof setTimeout> | undefined;
let durationTimer: ReturnType<typeof setTimeout> | undefined;
function replay(value: MTransitionName) {
  clearTimeout(timer);
  name.value = value;
  show.value = false;
  replayKey.value += 1;
  result.value = `正在入场：${value}`;
  timer = setTimeout(() => {
    show.value = true;
  }, 50);
}
function replayDuration() {
  clearTimeout(durationTimer);
  durationShow.value = false;
  durationKey.value += 1;
  durationTimer = setTimeout(() => {
    durationShow.value = true;
  }, 50);
}
onBeforeUnmount(() => {
  clearTimeout(timer);
  clearTimeout(durationTimer);
});
</script>
<style scoped lang="scss">
.preset-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}
.preset-grid button {
  padding: 9px 2px;
  font-size: 10px;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 6px;
  color: var(--m-text-color-primary);
  background: var(--m-bg-color-page);
  cursor: pointer;
}
.preset-grid button[aria-pressed='true'] {
  color: var(--m-primary-color);
  border-color: var(--m-primary-color);
}
.transition-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 110px;
  overflow: hidden;
  margin-top: 12px;
  border: 1px dashed var(--m-border-level-2-color);
  border-radius: 10px;
}
.transition-tile {
  padding: 20px;
  border-radius: 10px;
  background: var(--m-primary-color);
  color: #fff;
}
</style>
