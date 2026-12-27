<template>
  <div class="phone-demo">
    <DemoSection scene-id="empty-preset" title="内置预设"
      ><div class="demo-choices">
        <button v-for="value in presets" :key="value" :aria-pressed="preset === value" @click="preset = value">
          {{ value }}
        </button>
      </div>
      <MEmpty :preset="preset" :description="descriptions[preset]"
    /></DemoSection>
    <DemoSection scene-id="empty-custom" title="自定义图标与描述"
      ><MEmpty icon="gift" description="暂时没有礼物，去发现更多惊喜吧"
    /></DemoSection>
    <DemoSection scene-id="empty-action" title="操作按钮"
      ><MEmpty description="暂未加载内容"><button class="demo-action" @click="reload">重新加载</button></MEmpty>
      <p class="demo-caption" role="status">{{ result }}</p></DemoSection
    >
    <p v-if="notice" class="demo-toast" role="status">{{ notice }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MEmpty from '../../../../../packages/maple-uni/components/m-empty/m-empty.vue';
import { onBeforeUnmount, ref } from 'vue';
const presets = ['default', 'network', 'search'] as const;
const preset = ref<(typeof presets)[number]>('default');
const descriptions = { default: '暂无相关数据', network: '网络开小差了', search: '没有找到相关内容' };
const result = ref('点击按钮查看反馈');
const notice = ref('');
let timer: ReturnType<typeof setTimeout> | undefined;
function reload() {
  result.value = '已触发重新加载，请接入业务请求';
  notice.value = '已触发重新加载';
  clearTimeout(timer);
  timer = setTimeout(() => {
    notice.value = '';
  }, 1500);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<style scoped lang="scss">
:deep(.m-empty__icon-wrap .m-icon) {
  font-size: 36px;
}
</style>
