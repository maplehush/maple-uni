<template>
  <div
    class="browser-album"
    :class="{ single: urls.length === 1 }"
    :style="{ gridTemplateColumns: `repeat(${urls.length === 1 ? 1 : 2},minmax(0,1fr))` }"
  >
    <button
      v-for="(url, index) in urls.slice(0, maxCount)"
      :key="url"
      :aria-label="`预览图片 ${index + 1}`"
      @click="open(index)"
    >
      <img :src="url" :alt="`示例风景 ${index + 1}`" loading="lazy" /><span
        v-if="index === maxCount - 1 && urls.length > maxCount"
        class="album-more"
        >+{{ urls.length - maxCount }}</span
      >
    </button>
  </div>
  <div v-if="active !== null" class="album-preview" @click.self="close">
    <section ref="dialog" role="dialog" aria-label="图片预览" @keydown.tab="onTab">
      <div class="album-preview__toolbar">
        <span>{{ active + 1 }} / {{ urls.length }}</span
        ><button aria-label="关闭图片预览" @click="close">关闭</button>
      </div>
      <img :src="urls[active]" :alt="`大图 ${active + 1}`" />
      <div class="album-preview__actions">
        <button :disabled="active === 0" @click="active--">上一张</button
        ><button :disabled="active === urls.length - 1" @click="active++">下一张</button>
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
defineProps<{ urls: string[]; maxCount: number }>();
const active = ref<number | null>(null),
  dialog = ref<HTMLElement>();
let trigger: HTMLElement | null = null;
function open(index: number) {
  trigger = document.activeElement as HTMLElement;
  active.value = index;
  nextTick(() => dialog.value?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true }));
}
function close() {
  active.value = null;
  nextTick(() => {
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
  });
}
function onEscape(event: KeyboardEvent) {
  if (active.value !== null && event.key === 'Escape') {
    event.preventDefault();
    close();
  }
}
function onTab(event: KeyboardEvent) {
  const nodes = dialog.value?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
  if (!nodes?.length) return;
  const target = event.shiftKey ? nodes[0] : nodes[nodes.length - 1];
  if (document.activeElement === target) {
    event.preventDefault();
    nodes[event.shiftKey ? nodes.length - 1 : 0].focus();
  }
}
onMounted(() => window.addEventListener('keydown', onEscape));
onBeforeUnmount(() => window.removeEventListener('keydown', onEscape));
</script>
<style scoped lang="scss">
.browser-album {
  display: grid;
  gap: 6px;
}
.browser-album.single {
  max-width: 210px;
}
.browser-album > button {
  position: relative;
  padding: 0;
  border: 0;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  background: var(--m-bg-color-page);
  aspect-ratio: 1;
}
.browser-album.single > button {
  aspect-ratio: 1.4;
}
.browser-album img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.album-more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 45%);
  color: white;
  font-size: 24px;
}
.album-preview {
  position: fixed;
  inset: 0;
  z-index: 25;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(0 0 0 / 75%);
}
.album-preview section {
  width: 100%;
  max-width: 360px;
}
.album-preview section > img {
  display: block;
  width: 100%;
  max-height: 65vh;
  object-fit: contain;
  border-radius: 8px;
}
.album-preview__toolbar,
.album-preview__actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  color: white;
  padding: 10px 0;
  font-size: 12px;
}
.album-preview button {
  border: 1px solid rgb(255 255 255 / 50%);
  border-radius: 6px;
  background: transparent;
  color: white;
  padding: 7px 10px;
  cursor: pointer;
}
</style>
