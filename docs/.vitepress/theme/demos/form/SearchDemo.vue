<template>
  <div class="phone-demo">
    <DemoSection scene-id="search-basic" title="基础搜索"
      ><div class="search-row">
        <BrowserField
          v-model="basic"
          label="基础搜索"
          search
          round
          clearable
          placeholder="搜索组件"
          @submit="result = `提交搜索：${$event}`"
        />
        <div class="search-action" :class="{ visible: !!basic }">
          <button
            @click="
              basic = '';
              result = '已取消搜索';
            "
          >
            取消
          </button>
        </div>
      </div>
      <p class="demo-caption">输入后滑出取消按钮</p></DemoSection
    >
    <DemoSection scene-id="search-shape" title="输入框形状"
      ><div class="demo-stack">
        <BrowserField v-model="round" label="圆角搜索" search round placeholder="圆角搜索" /><BrowserField
          v-model="square"
          label="方角搜索"
          search
          placeholder="方角搜索"
        /></div
    ></DemoSection>
    <DemoSection scene-id="search-action" title="搜索操作"
      ><div class="search-row">
        <BrowserField
          v-model="action"
          label="操作搜索"
          search
          round
          placeholder="关键词"
          @submit="result = `提交搜索：${$event}`"
        /><button class="demo-action" @click="result = `提交搜索：${action}`">搜索</button>
      </div>
      <p class="demo-caption" role="status">{{ result }}</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserField from '../../components/BrowserField.vue';
const basic = ref(''),
  round = ref(''),
  square = ref(''),
  action = ref(''),
  result = ref('回车或点击搜索');
</script>
<style scoped lang="scss">
.search-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.search-action {
  width: 0;
  opacity: 0;
  overflow: hidden;
  flex-shrink: 0;
  transition:
    width 0.2s ease,
    opacity 0.2s ease;
}
.search-action.visible {
  width: 34px;
  opacity: 1;
}
.search-action button {
  padding: 4px 0;
  border: 0;
  background: transparent;
  color: var(--m-primary-color);
  white-space: nowrap;
  cursor: pointer;
  font-size: 12px;
}
.search-row > .demo-action {
  flex-shrink: 0;
}
</style>
