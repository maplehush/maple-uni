<template>
  <div class="phone-demo">
    <DemoSection scene-id="tag-theme" title="语义主题"
      ><div class="demo-buttons">
        <MTag v-for="theme in themes" :key="theme" :theme="theme">{{ theme }}</MTag>
      </div></DemoSection
    >
    <DemoSection scene-id="tag-variant" title="视觉形态"
      ><div class="demo-buttons">
        <MTag v-for="variant in variants" :key="variant" theme="primary" :variant="variant">{{ variant }}</MTag>
      </div></DemoSection
    >
    <DemoSection scene-id="tag-size" title="尺寸"
      ><div class="demo-buttons">
        <MTag v-for="size in sizes" :key="size" theme="primary" :size="size">{{ size }}</MTag>
      </div></DemoSection
    >
    <DemoSection scene-id="tag-closable" title="可关闭标签"
      ><div class="demo-buttons">
        <MTag
          v-if="visible"
          theme="primary"
          closable
          role="button"
          tabindex="0"
          aria-label="可关闭标签，按 Delete 移除"
          @close="visible = false"
          @keydown.delete.prevent="visible = false"
          >可关闭标签</MTag
        ><span v-else class="demo-caption" role="status">标签已移除</span
        ><button class="demo-action" @click="visible = true">恢复标签</button>
      </div></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MTag from '../../../../../packages/maple-uni/components/m-tag/m-tag.vue';
import { ref } from 'vue';
const themes = ['default', 'primary', 'success', 'warning', 'danger'] as const;
const variants = ['light', 'solid', 'outline'] as const;
const sizes = ['small', 'medium', 'large'] as const;
const visible = ref(true);
</script>
<style scoped lang="scss">
:deep(.m-tag__close) {
  cursor: pointer;
}
</style>
