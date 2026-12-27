<template>
  <div class="phone-demo">
    <DemoSection scene-id="cascader-tab" title="标签路径"
      ><button class="demo-cell-btn" @click="open('tab')">
        <span>选择地区</span><span>{{ results.tab || '请选择' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="cascader-step" title="步骤路径"
      ><button class="demo-cell-btn" @click="open('step')">
        <span>逐级选择</span><span>{{ results.step || '请选择' }} ›</span>
      </button></DemoSection
    >
    <DemoSection scene-id="cascader-async" title="异步加载数据"
      ><button class="demo-cell-btn" :disabled="loading" @click="load">
        {{ loading ? '正在加载地区...' : results.async || '异步加载并选择' }}
      </button>
      <p class="demo-caption">先加载完整 options 再打开，当前没有 lazy-load 参数。</p></DemoSection
    >
    <BrowserCascader
      :show="!!mode"
      :theme="mode === 'step' ? 'step' : 'tab'"
      title="选择地区"
      :options="options"
      @close="mode = null"
      @finish="finish"
    />
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { onBeforeUnmount, reactive, ref } from 'vue';
import BrowserCascader from '../../components/BrowserCascader.vue';
const mode = ref<'tab' | 'step' | 'async' | null>(null),
  loading = ref(false),
  results = reactive({ tab: '', step: '', async: '' });
const options = [
  {
    label: '浙江',
    value: 'zj',
    children: [
      {
        label: '杭州',
        value: 'hz',
        children: [
          { label: '西湖区', value: 'xh' },
          { label: '余杭区', value: 'yh' },
        ],
      },
      { label: '宁波', value: 'nb', children: [{ label: '海曙区', value: 'hs' }] },
    ],
  },
  {
    label: '江苏',
    value: 'js',
    children: [{ label: '南京', value: 'nj', children: [{ label: '鼓楼区', value: 'gl' }] }],
  },
];
let timer: ReturnType<typeof setTimeout> | undefined;
function open(value: 'tab' | 'step') {
  mode.value = value;
}
function load() {
  if (loading.value) return;
  loading.value = true;
  timer = setTimeout(() => {
    loading.value = false;
    mode.value = 'async';
  }, 600);
}
function finish(_values: Array<string | number>, labels: string[]) {
  if (mode.value) results[mode.value] = labels.join(' / ');
  mode.value = null;
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
