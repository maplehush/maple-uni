<template>
  <div class="browser-upload">
    <div v-for="(file, i) in files" :key="file.id" class="upload-tile">
      <button class="upload-image" :aria-label="`预览模拟图片 ${i + 1}`" @click="preview = file.url">
        <img :src="file.url" alt="本地模拟图片" /></button
      ><span v-if="file.status === 'uploading'" class="upload-status">上传中</span
      ><button v-if="file.status === 'failed'" class="upload-status failed" @click="start(file.id)">失败，重试</button
      ><button
        v-if="file.status !== 'uploading'"
        class="upload-remove"
        :aria-label="`删除模拟图片 ${i + 1}`"
        @click="remove(file.id)"
      >
        ×
      </button>
    </div>
    <button v-if="files.length < maxCount" class="upload-add" aria-label="添加模拟图片" @click="add">
      ＋<small>{{ files.length }} / {{ maxCount }}</small>
    </button>
  </div>
  <p class="demo-caption" role="status">本地模拟，未上传服务器 · {{ files.length }} 张</p>
  <BrowserSheet :show="!!preview" title="本地图片预览" :show-confirm="false" @close="preview = ''"
    ><img class="upload-preview" :src="preview" alt="模拟图片预览"
  /></BrowserSheet>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { withBase } from 'vitepress';
import BrowserSheet from './BrowserSheet.vue';
type Status = 'done' | 'uploading' | 'failed';
interface File {
  id: number;
  url: string;
  status: Status;
}
const props = withDefaults(defineProps<{ maxCount?: number; statuses?: boolean }>(), { maxCount: 3 });
let nextId = 3;
const url = (n: number) => withBase(`/demo/album-${(n % 3) + 1}.svg`);
const files = ref<File[]>(
    props.statuses
      ? [
          { id: 0, url: url(0), status: 'done' },
          { id: 1, url: url(1), status: 'uploading' },
          { id: 2, url: url(2), status: 'failed' },
        ]
      : []
  ),
  preview = ref('');
const timers = new Map<number, ReturnType<typeof setTimeout>>();
function start(id: number) {
  const file = files.value.find((f) => f.id === id);
  if (!file) return;
  clearTimeout(timers.get(id));
  file.status = 'uploading';
  const timer = setTimeout(() => {
    const current = files.value.find((f) => f.id === id);
    if (current) current.status = 'done';
    timers.delete(id);
  }, 600);
  timers.set(id, timer);
}
function add() {
  if (files.value.length >= props.maxCount) return;
  const id = nextId++;
  files.value.push({ id, url: url(id), status: 'uploading' });
  start(id);
}
function remove(id: number) {
  clearTimeout(timers.get(id));
  timers.delete(id);
  files.value = files.value.filter((f) => f.id !== id);
}
onBeforeUnmount(() => {
  for (const timer of timers.values()) clearTimeout(timer);
  timers.clear();
});
</script>
<style scoped lang="scss">
.browser-upload {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
}
.upload-tile,
.upload-add {
  position: relative;
  aspect-ratio: 1;
  min-width: 0;
  overflow: hidden;
  border-radius: 8px;
}
.upload-image {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.upload-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.upload-status {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 50%);
  color: white;
  font-size: 10px;
  pointer-events: none;
}
.upload-status.failed {
  border: 0;
  pointer-events: auto;
  cursor: pointer;
}
.upload-remove {
  position: absolute;
  right: 1px;
  top: 1px;
  width: 19px;
  height: 19px;
  border: 0;
  border-radius: 50%;
  background: rgb(0 0 0 / 60%);
  color: white;
  cursor: pointer;
}
.upload-add {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px dashed var(--m-border-level-2-color);
  background: var(--m-bg-color-page);
  color: var(--m-text-color-placeholder);
  font-size: 26px;
  cursor: pointer;
}
.upload-add small {
  font-size: 10px;
}
.upload-preview {
  width: 100%;
  display: block;
  border-radius: 8px;
}
</style>
