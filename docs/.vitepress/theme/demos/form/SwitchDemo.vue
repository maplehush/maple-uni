<template>
  <div class="phone-demo">
    <DemoSection scene-id="switch-basic" title="基础切换"
      ><div class="demo-control-row">
        <MSwitch
          v-model="enabled"
          role="switch"
          :aria-checked="enabled"
          aria-label="基础开关"
          tabindex="0"
          @keydown.space.prevent="enabled = !enabled"
        /><span role="status">{{ enabled ? '已开启' : '已关闭' }}</span>
      </div></DemoSection
    >
    <DemoSection scene-id="switch-size" title="开关尺寸"
      ><div class="demo-control-row">
        <label v-for="size in sizes" :key="size" class="demo-size-item"
          ><MSwitch
            v-model="sizesEnabled[size]"
            :size="size"
            role="switch"
            :aria-checked="sizesEnabled[size]"
            :aria-label="`${size} 开关`"
            tabindex="0"
            @keydown.space.prevent="sizesEnabled[size] = !sizesEnabled[size]"
          /><span>{{ size }}</span></label
        >
      </div></DemoSection
    >
    <DemoSection scene-id="switch-loading" title="加载与异步切换" desc="等待 1.5 秒后更新受控值，加载期间不重复提交。"
      ><div class="demo-control-row">
        <MSwitch
          :model-value="asyncEnabled"
          :loading="pending"
          role="switch"
          :aria-checked="asyncEnabled"
          :aria-disabled="pending"
          aria-label="异步开关"
          tabindex="0"
          @update:model-value="onAsyncChange"
          @keydown.space.prevent="onAsyncChange(!asyncEnabled)"
        /><span role="status">{{ pending ? '正在切换…' : asyncEnabled ? '已开启' : '已关闭' }}</span>
      </div></DemoSection
    >
    <DemoSection scene-id="switch-disabled" title="禁用状态"
      ><div class="demo-control-row">
        <MSwitch
          :model-value="false"
          :disabled="true"
          role="switch"
          aria-checked="false"
          aria-disabled="true"
          aria-label="未选禁用开关"
        /><MSwitch
          :model-value="true"
          :disabled="true"
          role="switch"
          aria-checked="true"
          aria-disabled="true"
          aria-label="已选禁用开关"
        /></div
    ></DemoSection>
  </div>
</template>
<script setup lang="ts">
import { onBeforeUnmount, reactive, ref } from 'vue';
import MSwitch, { type MSwitchSize } from '../../../../../packages/maple-uni/components/m-switch/m-switch.vue';
import DemoSection from '../../components/DemoSection.vue';
const enabled = ref(false);
const sizes: MSwitchSize[] = ['small', 'medium', 'large'];
const sizesEnabled = reactive<Record<MSwitchSize, boolean>>({ small: true, medium: true, large: true });
const asyncEnabled = ref(false),
  pending = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;
function onAsyncChange(value: boolean) {
  if (pending.value) return;
  pending.value = true;
  timer = setTimeout(() => {
    asyncEnabled.value = value;
    pending.value = false;
  }, 1500);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
