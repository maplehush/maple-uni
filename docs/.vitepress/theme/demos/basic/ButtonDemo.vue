<template>
  <div class="phone-demo">
    <DemoSection scene-id="button-color" title="语义颜色"
      ><div class="demo-buttons">
        <MButton v-for="item in colors" :key="item.value" :color="item.value" @click="result = `点击了${item.label}`">{{
          item.label
        }}</MButton>
      </div></DemoSection
    >
    <DemoSection scene-id="button-variant" title="按钮形态"
      ><div class="demo-buttons">
        <MButton
          v-for="item in variants"
          :key="item.value"
          color="primary"
          :variant="item.value"
          @click="result = `点击了${item.label}`"
          >{{ item.label }}</MButton
        >
      </div></DemoSection
    >
    <DemoSection scene-id="button-size" title="按钮尺寸"
      ><div class="demo-buttons">
        <MButton color="primary" size="small" @click="result = '点击了小号按钮'">小号</MButton
        ><MButton color="primary" size="medium" @click="result = '点击了中号按钮'">中号</MButton
        ><MButton color="primary" size="large" @click="result = '点击了大号按钮'">大号</MButton>
      </div></DemoSection
    >
    <DemoSection scene-id="button-shape" title="按钮形状"
      ><div class="demo-buttons">
        <MButton color="primary" shape="rectangle" @click="result = '点击了矩形按钮'">矩形</MButton
        ><MButton color="primary" shape="round" @click="result = '点击了胶囊按钮'">胶囊</MButton
        ><MButton
          color="primary"
          shape="circle"
          icon="plus"
          aria-label="添加"
          @click="result = '点击了圆形按钮'"
        /><MButton color="primary" shape="round" :block="true" @click="result = '点击了通栏按钮'">通栏按钮</MButton>
      </div></DemoSection
    >
    <DemoSection scene-id="button-disabled" title="禁用状态"
      ><div class="demo-buttons">
        <MButton color="primary" :disabled="true">禁用主按钮</MButton
        ><MButton color="primary" variant="outlined" :disabled="true">描边禁用</MButton
        ><MButton color="primary" variant="text" :disabled="true">文字禁用</MButton>
      </div></DemoSection
    >
    <DemoSection scene-id="button-loading" title="加载状态"
      ><MButton
        color="primary"
        :loading="loading"
        :aria-busy="loading"
        :aria-label="loading ? '提交中...' : '点击加载'"
        @click="onSubmit"
        >{{ loading ? '提交中...' : '点击加载' }}</MButton
      ></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import type { MButtonColor, MButtonVariant } from '../../../../../packages/maple-uni/components/m-button/types';
import MButton from '../../../../../packages/maple-uni/components/m-button/m-button.vue';
import DemoSection from '../../components/DemoSection.vue';
const colors: Array<{ value: MButtonColor; label: string }> = [
  { value: 'primary', label: '主按钮' },
  { value: 'default', label: '默认按钮' },
  { value: 'danger', label: '危险按钮' },
  { value: 'success', label: '成功按钮' },
  { value: 'warning', label: '警告按钮' },
];
const variants: Array<{ value: MButtonVariant; label: string }> = [
  { value: 'solid', label: '实心按钮' },
  { value: 'outlined', label: '描边按钮' },
  { value: 'dashed', label: '虚线按钮' },
  { value: 'light', label: '浅底按钮' },
  { value: 'text', label: '文字按钮' },
];
const loading = ref(false);
const result = ref('点击按钮查看交互结果');
let timer: ReturnType<typeof setTimeout> | undefined;
function onSubmit() {
  if (loading.value) return;
  loading.value = true;
  result.value = '正在提交';
  timer = setTimeout(() => {
    loading.value = false;
    result.value = '提交完成';
  }, 1500);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
