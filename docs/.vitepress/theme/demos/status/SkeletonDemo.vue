<template>
  <div class="phone-demo">
    <DemoSection scene-id="skeleton-basic" title="显示开关" desc="切换 loading 查看骨架与真实内容"
      ><button type="button" class="demo-action" @click="loading = !loading">
        {{ loading ? '切换为真实内容' : '恢复骨架占位' }}
      </button>
      <div class="placeholder-box">
        <MSkeleton :loading="loading"
          ><strong>maple-uni 骨架屏</strong>
          <p>数据加载完成后替换为真实业务内容。</p></MSkeleton
        >
      </div></DemoSection
    >
    <DemoSection scene-id="skeleton-animation" title="动效模式"
      ><div class="demo-choices">
        <button v-for="mode in animations" :key="mode" :aria-pressed="animation === mode" @click="animation = mode">
          {{ mode }}
        </button>
      </div>
      <MSkeleton :animation="animation" :row="2"
    /></DemoSection>
    <DemoSection scene-id="skeleton-preset" title="内置场景预设"
      ><div class="demo-choices">
        <button v-for="value in presets" :key="value" :aria-pressed="preset === value" @click="preset = value">
          {{ value }}
        </button>
      </div>
      <MSkeleton :preset="preset"
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MSkeleton from '../../../../../packages/maple-uni/components/m-skeleton/m-skeleton.vue';
import { ref } from 'vue';
const loading = ref(true);
const animations = ['shimmer', 'pulse', 'none'] as const;
const presets = ['text', 'avatar-text', 'card', 'grid'] as const;
const animation = ref<(typeof animations)[number]>('shimmer');
const preset = ref<(typeof presets)[number]>('avatar-text');
</script>
<style scoped lang="scss">
.placeholder-box {
  margin-top: 16px;
  min-height: 100px;
}
</style>
