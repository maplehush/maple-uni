<template>
  <div class="phone-demo">
    <DemoSection scene-id="keyboard-number" title="数字键盘"
      ><button class="demo-cell-btn" @click="open('number')">
        <span>输入数字</span><span>{{ values.number || '未输入' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="keyboard-idcard" title="身份证键盘"
      ><button class="demo-cell-btn" @click="open('idcard')">
        <span>输入身份证</span><span>{{ values.idcard || '支持 X' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="keyboard-car" title="车牌键盘"
      ><button class="demo-cell-btn" @click="open('plate')">
        <span>输入车牌</span><span>{{ values.plate || '先省份后字母' }} ›</span>
      </button></DemoSection
    >
    <BrowserKeyboard
      :show="show"
      :title="`键盘：${mode}`"
      :model-value="values[mode]"
      :mode="mode"
      @update:model-value="values[mode] = $event"
      @close="show = false"
    />
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { reactive, ref } from 'vue';
import BrowserKeyboard from '../../components/BrowserKeyboard.vue';
const mode = ref<'number' | 'idcard' | 'plate'>('number'),
  show = ref(false);
const values = reactive({ number: '', idcard: '', plate: '' });
function open(value: typeof mode.value) {
  mode.value = value;
  show.value = true;
}
</script>
