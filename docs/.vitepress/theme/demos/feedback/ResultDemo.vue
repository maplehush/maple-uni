<template>
  <div class="phone-demo">
    <DemoSection scene-id="result-status" title="结果状态"
      ><div class="demo-choices">
        <button v-for="value in statuses" :key="value" :aria-pressed="status === value" @click="status = value">
          {{ value }}
        </button>
      </div>
      <MResult
        :theme="nativeTheme"
        :icon="status === 'waiting' ? 'loader-circle' : status === 'info' ? 'info' : ''"
        :title="titles[status]"
        description="结果内容由业务配置"
    /></DemoSection>
    <DemoSection scene-id="result-actions" title="操作按钮"
      ><MResult theme="success" title="操作成功" description="可继续操作或返回"
        ><div class="demo-buttons">
          <button class="demo-action" @click="result = '点击了主操作'">继续操作</button
          ><button class="demo-action" @click="result = '点击了次操作'">返回</button>
        </div></MResult
      >
      <p class="demo-caption" role="status">{{ result }}</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MResult from '../../../../../packages/maple-uni/components/m-result/m-result.vue';
import { computed, ref } from 'vue';
const statuses = ['success', 'error', 'warning', 'info', 'waiting'] as const;
const status = ref<(typeof statuses)[number]>('success'),
  result = ref('点击按钮查看反馈');
const nativeTheme = computed(() =>
  status.value === 'success' || status.value === 'error' || status.value === 'warning' ? status.value : 'default'
);
const titles = { success: '操作成功', error: '操作失败', warning: '请注意', info: '提示信息', waiting: '正在等待' };
</script>
<style scoped lang="scss">
:deep(.m-result .m-icon) {
  font-size: 42px;
}
:deep(.m-icon-loader-circle) {
  animation: m-icon-spin 0.9s linear infinite;
}
</style>
