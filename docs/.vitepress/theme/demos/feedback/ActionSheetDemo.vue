<template>
  <div class="phone-demo">
    <DemoSection scene-id="action-sheet-basic" title="基础选项"
      ><button class="demo-action" @click="mode = 'basic'">打开操作菜单</button></DemoSection
    >
    <DemoSection scene-id="action-sheet-desc" title="描述与副文案"
      ><button class="demo-action" @click="mode = 'desc'">打开描述菜单</button></DemoSection
    >
    <DemoSection scene-id="action-sheet-danger" title="危险操作"
      ><button class="demo-action" @click="mode = 'danger'">打开危险菜单</button></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
    <BrowserSheet :show="!!mode" title="操作菜单" :show-confirm="false" @close="mode = null"
      ><p v-if="mode === 'desc'" class="demo-caption">请选择处理方式</p>
      <div class="action-options">
        <button
          v-for="item in actions"
          :key="item.label"
          :disabled="item.disabled"
          :class="{ danger: item.danger }"
          @click="
            result = `已选择：${item.label}`;
            mode = null;
          "
        >
          {{ item.label }}<small v-if="mode === 'desc'">{{ item.subname }}</small>
        </button>
      </div>
      <button class="demo-action action-cancel" @click="mode = null">取消</button></BrowserSheet
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { computed, ref } from 'vue';
import BrowserSheet from '../../components/BrowserSheet.vue';
const mode = ref<'basic' | 'desc' | 'danger' | null>(null),
  result = ref('选择操作后回显');
const actions = computed(() =>
  mode.value === 'danger'
    ? [
        { label: '删除内容', danger: true, disabled: false, subname: '' },
        { label: '暂不可用', danger: false, disabled: true, subname: '' },
      ]
    : [
        { label: '保存', subname: '保留当前修改', danger: false, disabled: false },
        { label: '另存为', subname: '保存一份副本', danger: false, disabled: false },
      ]
);
</script>
<style scoped lang="scss">
.action-options button {
  display: block;
  width: 100%;
  padding: 14px 8px;
  border: 0;
  border-bottom: 1px solid var(--m-border-level-1-color);
  background: transparent;
  color: var(--m-text-color-primary);
  cursor: pointer;
  font-size: 14px;
}
.action-options small {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--m-text-color-secondary);
}
.action-options .danger {
  color: var(--m-danger-color);
}
.action-cancel {
  width: 100%;
  justify-content: center;
  margin-top: 12px;
}
</style>
