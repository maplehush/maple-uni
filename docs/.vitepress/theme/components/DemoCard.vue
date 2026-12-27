<template>
  <div class="demo-card" :data-scene-card="sceneId">
    <div class="demo-card__bar">
      <div class="demo-card__meta">
        <span v-if="title" class="demo-card__title">{{ title }}</span>
        <span class="demo-card__lang">{{ lang }}</span>
      </div>
      <div class="demo-card__actions">
        <button
          v-if="sceneId"
          type="button"
          class="demo-card__btn"
          title="在手机预览中定位此示例"
          :aria-label="`查看演示：${title}`"
          @click="bridge.locateScene(sceneId)"
        >
          <Smartphone :size="14" />
          <span>查看演示</span>
        </button>

        <button
          v-if="collapsible"
          type="button"
          class="demo-card__btn"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >
          <Code2 :size="14" />
          <span>{{ expanded ? '收起代码' : '展开代码' }}</span>
        </button>

        <button type="button" class="demo-card__btn" @click="onCopy">
          <Check v-if="copied" :size="14" />
          <Copy v-else :size="14" />
          <span>{{ copied ? '已复制' : '复制' }}</span>
        </button>
      </div>
    </div>

    <p v-if="copyFailed" class="demo-card__copy-error" role="status">复制失败，请展开代码手动选择复制。</p>
    <div v-show="expanded" ref="codeWrapRef" class="demo-card__code">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Check, Code2, Copy, Smartphone } from 'lucide-vue-next';
import { onBeforeUnmount, ref } from 'vue';
import { useDemoBridge } from '../composables/useDemoBridge';

const props = withDefaults(
  defineProps<{
    sceneId?: string;
    title?: string;
    lang?: string;
    collapsible?: boolean;
    defaultExpanded?: boolean;
  }>(),
  {
    sceneId: '',
    title: '',
    lang: 'vue',
    collapsible: false,
    defaultExpanded: true,
  }
);

const bridge = useDemoBridge();
const expanded = ref(props.collapsible ? props.defaultExpanded : true);
const copied = ref(false);
const codeWrapRef = ref<HTMLElement | null>(null);

const copyFailed = ref(false);
let copyTimer: ReturnType<typeof setTimeout> | undefined;
let unmounted = false;
async function onCopy() {
  const raw = codeWrapRef.value?.querySelector('pre code')?.textContent ?? '';
  if (!raw.trim()) return;
  try {
    await navigator.clipboard.writeText(raw);
    if (unmounted) return;
    copyFailed.value = false;
    copied.value = true;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copied.value = false;
    }, 1500);
  } catch {
    if (!unmounted) copyFailed.value = true;
  }
}
onBeforeUnmount(() => {
  unmounted = true;
  clearTimeout(copyTimer);
});
</script>

<style lang="scss" scoped>
.demo-card {
  margin: 14px 0 24px;
  border-radius: 12px;
  border: 1px solid var(--doc-border);
  background-color: var(--doc-code-bg);
  overflow: hidden;

  &__bar {
    min-height: 40px;
    padding: 6px 12px;
    border-bottom: 1px solid var(--doc-border);
    background-color: var(--doc-bg-surface);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  &__meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  &__title {
    font-size: 13px;
    font-weight: 600;
    color: var(--doc-text-primary);
  }

  &__lang {
    padding: 1px 6px;
    border-radius: 4px;
    font-size: 11px;
    font-family: ui-monospace, monospace;
    color: var(--doc-text-muted);
    background-color: var(--doc-bg-subtle);
  }

  &__actions {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  &__btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 28px;
    padding: 0 9px;
    border-radius: 6px;
    border: none;
    background: transparent;
    color: var(--doc-text-secondary);
    font-size: 12px;
    cursor: pointer;

    &:hover {
      background-color: var(--doc-bg-subtle);
      color: var(--m-primary-color);
    }
  }

  &__code :deep(div[class*='language-']) {
    margin: 0;
    border: none;
    border-radius: 0;
  }
}
.demo-card__copy-error {
  padding: 0 12px;
  font-size: 12px;
}
@media (max-width: 767px) {
  .demo-card__bar {
    flex-wrap: wrap;
    gap: 6px;
  }
  .demo-card__meta {
    width: 100%;
  }
  .demo-card__actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
