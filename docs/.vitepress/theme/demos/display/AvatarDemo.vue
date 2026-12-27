<template>
  <div class="phone-demo">
    <DemoSection scene-id="avatar-size" title="尺寸"
      ><div class="demo-control-row">
        <div v-for="size in sizes" :key="size" class="demo-size-item">
          <BrowserAvatar :size="size" text="枫" /><span>{{ size }}</span>
        </div>
      </div></DemoSection
    >
    <DemoSection scene-id="avatar-shape" title="形状"
      ><div class="demo-control-row">
        <BrowserAvatar text="圆" shape="circle" /><BrowserAvatar text="方" shape="square" /></div
    ></DemoSection>
    <DemoSection scene-id="avatar-fallback" title="图片与兜底"
      ><div class="demo-control-row">
        <div class="demo-size-item"><BrowserAvatar :src="image" label="图片头像" /><span>图片头像</span></div>
        <div class="demo-size-item">
          <BrowserAvatar src="data:image/png;base64,AA==" text="枫" label="裂图文字兜底" /><span>裂图文字兜底</span>
        </div>
        <div class="demo-size-item"><BrowserAvatar icon="user" label="图标头像" /><span>图标头像</span></div>
      </div></DemoSection
    >
    <DemoSection scene-id="avatar-group" title="头像组"
      ><div class="browser-avatar-group" :data-cascading="cascading">
        <span v-for="(item, i) in visibleItems" :key="i" :style="itemStyle(i)"><BrowserAvatar v-bind="item" /></span
        ><span v-if="overflow > 0" :style="itemStyle(visibleItems.length)"
          ><BrowserAvatar :text="`+${overflow}`"
        /></span>
      </div>
      <div class="demo-choices avatar-controls">
        <button @click="cascading = cascading === 'right-up' ? 'left-up' : 'right-up'">切换叠放方向</button
        ><button :disabled="max <= 1" @click="max--">减少上限</button
        ><button :disabled="max >= items.length" @click="max++">增加上限</button>
      </div>
      <p class="demo-caption" role="status">{{ cascading }} · max={{ max }} · 溢出 {{ overflow }} 人</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { computed, ref } from 'vue';
import { withBase } from 'vitepress';
import BrowserAvatar from '../../components/BrowserAvatar.vue';
const image = withBase('/demo/album-1.svg');
const sizes = ['small', 'medium', 'large'] as const;
const max = ref(3),
  cascading = ref<'right-up' | 'left-up'>('right-up');
const items = [{ src: image }, { text: '枫' }, { icon: 'user' }, { text: '林' }, { text: '云' }, { text: '月' }];
const visibleItems = computed(() => items.slice(0, max.value));
const overflow = computed(() => items.length - visibleItems.value.length);
function itemStyle(i: number) {
  const total = visibleItems.value.length + (overflow.value ? 1 : 0);
  return { marginLeft: i > 0 ? '-9px' : '0', zIndex: cascading.value === 'left-up' ? total - i : i + 1 };
}
</script>
<style scoped lang="scss">
.browser-avatar-group {
  display: flex;
  align-items: center;
  max-width: 100%;
  overflow-x: auto;
  padding: 2px;
}
.browser-avatar-group > span {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
}
.browser-avatar-group :deep(.browser-avatar) {
  border: 2px solid var(--m-bg-color-container);
  box-sizing: border-box;
}
.avatar-controls {
  margin-top: 16px;
}
</style>
