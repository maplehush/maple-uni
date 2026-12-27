<template>
  <div class="phone-demo">
    <DemoSection scene-id="text-color" title="语义颜色"
      ><div class="demo-stack"><MText v-for="type in types" :key="type" :type="type" :text="type" /></div
    ></DemoSection>
    <DemoSection scene-id="text-format" title="格式化"
      ><div class="demo-stack">
        <MText text="13800138000" mode="phone" encrypt /><MText :text="1234.5" mode="price" /><span class="demo-caption"
          >手机号脱敏；金额保留两位小数</span
        >
      </div></DemoSection
    >
    <DemoSection scene-id="text-ellipsis" title="文本省略"
      ><div class="demo-stack"><MText :text="longText" :lines="1" /><MText :text="longText" :lines="2" /></div
    ></DemoSection>
    <DemoSection scene-id="text-copy" title="点击复制"
      ><button class="demo-copy-text" @click="copy(copyText)">
        <MText :text="copyText" /><MIcon name="copy" aria-hidden="true" />
      </button>
      <p class="demo-caption" role="status">
        {{ copied ? `已复制内容：${copied}` : '点击上方文本复制原文' }}
      </p></DemoSection
    >
    <p v-if="message" class="demo-toast" role="status">{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MText from '../../../../../packages/maple-uni/components/m-text/m-text.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import type { MTextType } from '../../../../../packages/maple-uni/components/m-text/m-text.vue';
import { useDemoFeedback } from '../../composables/useDemoFeedback';
const { message, copied, copy } = useDemoFeedback();
const types: MTextType[] = ['default', 'secondary', 'primary', 'success', 'warning', 'danger'];
const longText = 'Maple Uni 提供统一的设计变量与组件。较长的内容可以按一行或两行省略，让页面保持紧凑。'.repeat(3);
const copyText = 'maple-uni 组件库';
</script>
<style scoped lang="scss">
:deep(.m-text) {
  min-width: 0;
}
:deep(.m-text-wrap--block .m-text) {
  width: 100%;
}
</style>
