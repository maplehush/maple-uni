<template>
  <div class="phone-demo">
    <DemoSection scene-id="share-sheet-basic" title="单行分享"
      ><button class="demo-action" @click="mode = 'basic'">打开分享面板</button></DemoSection
    >
    <DemoSection scene-id="share-sheet-multiline" title="多行选项"
      ><button class="demo-action" @click="mode = 'multiline'">打开多行分享</button></DemoSection
    >
    <DemoSection scene-id="share-sheet-desc" title="副标题说明"
      ><button class="demo-action" @click="mode = 'desc'">打开说明分享</button></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
    <BrowserSheet :show="!!mode" title="立即分享给好友" :show-confirm="false" @close="mode = null"
      ><p v-if="mode === 'desc'" class="demo-caption">选择一种方式分享，此处仅模拟点击反馈。</p>
      <div v-for="(row, i) in mode === 'multiline' ? rows : [rows[0]]" :key="i" class="share-options">
        <button
          v-for="option in row"
          :key="option.name"
          @click="
            result = `模拟选择：${option.name}`;
            mode = null;
          "
        >
          <MIcon :name="option.icon" size="22px" aria-hidden="true" /><span>{{ option.name }}</span>
        </button>
      </div>
      <button class="demo-action share-cancel" @click="mode = null">取消</button></BrowserSheet
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import { ref } from 'vue';
import BrowserSheet from '../../components/BrowserSheet.vue';
const mode = ref<'basic' | 'multiline' | 'desc' | null>(null),
  result = ref('浏览器不会触发原生分享');
const rows = [
  [
    { name: '微信好友', icon: 'message-circle' },
    { name: '朋友圈', icon: 'compass' },
    { name: '复制链接', icon: 'link' },
    { name: '更多', icon: 'share-2' },
  ],
  [
    { name: '保存海报', icon: 'camera' },
    { name: '收藏', icon: 'star' },
    { name: '发送给朋友', icon: 'user' },
  ],
];
</script>
<style scoped lang="scss">
.share-options {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  overscroll-behavior: contain;
  padding: 12px 0;
}
.share-options button {
  flex: 0 0 54px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  border: 0;
  background: transparent;
  color: var(--m-text-color-primary);
  cursor: pointer;
}
.share-options :deep(.m-icon) {
  padding: 10px;
  border-radius: 50%;
  background: var(--m-bg-color-secondarycontainer);
  box-sizing: content-box;
}
.share-options span {
  font-size: 10px;
  white-space: nowrap;
}
.share-cancel {
  width: 100%;
  justify-content: center;
  margin-top: 10px;
}
</style>
