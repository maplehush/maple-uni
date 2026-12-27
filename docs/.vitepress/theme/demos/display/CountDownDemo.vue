<template>
  <div class="phone-demo">
    <DemoSection scene-id="count-down-basic" title="标准格式"
      ><div class="demo-stack">
        <MCountDown :time="3661000" /><MCountDown :time="10900" millisecond format="ss.SSS" /></div
    ></DemoSection>
    <DemoSection scene-id="count-down-theme" title="主题"
      ><div class="demo-stack">
        <MCountDown :time="3661000" theme="square" /><MCountDown :time="3661000" theme="round" /></div
    ></DemoSection>
    <DemoSection scene-id="count-down-control" title="命令控制"
      ><MCountDown
        ref="counter"
        :time="10000"
        :auto-start="false"
        format="ss.SSS"
        millisecond
        @finish="result = '倒计时已结束'"
      />
      <div class="demo-choices countdown-controls">
        <button
          @click="
            counter?.start();
            result = '计时中';
          "
        >
          开始</button
        ><button
          @click="
            counter?.pause();
            result = '已暂停';
          "
        >
          暂停</button
        ><button
          @click="
            counter?.reset();
            result = '已重置为 10 秒';
          "
        >
          重置
        </button>
      </div>
      <p class="demo-caption" role="status">{{ result }}</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MCountDown from '../../../../../packages/maple-uni/components/m-count-down/m-count-down.vue';
import { ref } from 'vue';
import type { MCountDownExpose } from '../../../../../packages/maple-uni/components/m-count-down/m-count-down.vue';
const counter = ref<MCountDownExpose>();
const result = ref('等待开始');
</script>
<style scoped lang="scss">
.countdown-controls {
  margin-top: 16px;
}
</style>
