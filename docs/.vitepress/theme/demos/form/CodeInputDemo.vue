<template>
  <div class="phone-demo">
    <DemoSection scene-id="code-input-basic" title="验证码输入"
      ><button class="code-cells" aria-label="输入六位验证码" @click="open('basic', 6)">
        <span v-for="i in 6" :key="i">{{ values.basic[i - 1] || '' }}</span>
      </button>
      <p class="demo-caption" role="status">
        {{ values.basic.length === 6 ? '验证码已输入完成' : '点击格子唤起屏内数字键盘' }}
      </p></DemoSection
    >
    <DemoSection scene-id="code-input-mask" title="掩码显示"
      ><button class="code-cells" aria-label="输入掩码验证码" @click="open('mask', 6)">
        <span v-for="i in 6" :key="i">{{ values.mask[i - 1] ? '●' : '' }}</span>
      </button></DemoSection
    >
    <DemoSection scene-id="code-input-size" title="格数与间距"
      ><button class="code-cells four" aria-label="输入四位验证码" @click="open('four', 4)">
        <span v-for="i in 4" :key="i">{{ values.four[i - 1] || '' }}</span>
      </button>
      <p class="demo-caption">通过 length/gutter 配置；没有 size 参数。</p></DemoSection
    >
    <BrowserKeyboard
      :show="show"
      title="验证码数字键盘"
      :model-value="values[active]"
      :maxlength="length"
      :mask="active === 'mask'"
      @update:model-value="values[active] = $event"
      @close="show = false"
    />
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { reactive, ref } from 'vue';
import BrowserKeyboard from '../../components/BrowserKeyboard.vue';
const values = reactive({ basic: '', mask: '', four: '' });
const active = ref<'basic' | 'mask' | 'four'>('basic'),
  length = ref(6),
  show = ref(false);
function open(key: 'basic' | 'mask' | 'four', count: number) {
  active.value = key;
  length.value = count;
  show.value = true;
}
</script>
<style scoped lang="scss">
.code-cells {
  display: flex;
  gap: 5px;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.code-cells span {
  flex: 1;
  min-width: 0;
  height: 40px;
  display: grid;
  place-items: center;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 6px;
  color: var(--m-text-color-primary);
  font-size: 18px;
}
.code-cells:focus-visible {
  outline: 2px solid var(--m-primary-color);
  outline-offset: 3px;
}
.code-cells.four {
  gap: 12px;
}
.code-cells.four span {
  background: var(--m-bg-color-secondarycontainer);
}
</style>
