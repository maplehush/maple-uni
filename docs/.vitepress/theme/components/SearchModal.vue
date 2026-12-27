<template>
  <Teleport to="body"
    ><div v-if="open" class="search-overlay" @click.self="close">
      <section ref="dialog" class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
        <h2 id="search-title" class="sr-only">搜索组件</h2>
        <div class="search-input-row">
          <Search :size="22" /><input
            ref="input"
            v-model="query"
            role="combobox"
            aria-autocomplete="list"
            aria-controls="search-results"
            aria-expanded="true"
            :aria-activedescendant="results[active] ? `result-${results[active].id}` : undefined"
            aria-label="搜索名称、标签或用途"
            placeholder="搜索名称、标签或用途…"
          /><button class="key-button" aria-label="关闭搜索" @click="close">Esc</button>
        </div>
        <div id="search-results" class="search-results" role="listbox" aria-label="搜索结果">
          <p class="search-caption">{{ query ? `找到 ${results.length} 个组件` : '快速前往组件' }}</p>
          <button
            v-for="(item, index) in results"
            :id="`result-${item.id}`"
            :key="item.id"
            class="search-result"
            :class="{ 'is-active': index === active }"
            role="option"
            :aria-selected="index === active"
            @mouseenter="active = index"
            @focus="active = index"
            @click="go(index)"
          >
            <div class="search-result__head">
              <strong><HighlightText :text="`${item.name} ${item.title}`" :query="query" /></strong
              ><small>{{ item.categoryTitle }}</small>
            </div>
            <code><HighlightText :text="item.tag" :query="query" /></code>
            <p><HighlightText :text="item.desc" :query="query" /></p>
          </button>
          <div v-if="!results.length" class="search-no-results">
            <Search :size="28" /><strong>没有找到相关组件</strong><span>试试中文名称、英文名或用途关键词。</span>
          </div>
        </div>
        <footer class="search-footer"><span>↑ ↓ 选择</span><span>↵ 前往</span><span>Esc 关闭</span></footer>
      </section>
    </div></Teleport
  >
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter, withBase } from 'vitepress';
import { Search } from 'lucide-vue-next';
import { DOC_COMPONENTS } from '../../data/catalog.generated';
import HighlightText from './HighlightText.vue';
const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ 'update:open': [value: boolean] }>();
const router = useRouter();
const query = ref('');
const active = ref(0);
const input = ref<HTMLInputElement>();
const dialog = ref<HTMLElement>();
let previousFocus: HTMLElement | null = null;
const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  return DOC_COMPONENTS.filter((item) =>
    `${item.name} ${item.title} ${item.tag} ${item.desc}`.toLowerCase().includes(q)
  );
});
watch(query, () => {
  active.value = 0;
});
watch(
  () => props.open,
  async (open) => {
    if (open) {
      previousFocus = document.activeElement as HTMLElement;
      query.value = '';
      active.value = 0;
      await nextTick();
      input.value?.focus();
    } else {
      await nextTick();
      previousFocus?.focus();
    }
  }
);
function close() {
  emit('update:open', false);
}
function go(index: number) {
  const item = results.value[index];
  if (!item) return;
  close();
  void router.go(withBase(item.link));
}
function onKey(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    emit('update:open', !props.open);
    return;
  }
  if (!props.open) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    active.value = Math.max(0, Math.min(results.value.length - 1, active.value + (event.key === 'ArrowDown' ? 1 : -1)));
    nextTick(() =>
      document.getElementById(`result-${results.value[active.value]?.id}`)?.scrollIntoView({ block: 'nearest' })
    );
  } else if (
    event.key === 'Enter' &&
    (event.target === input.value || (event.target as HTMLElement).closest('.search-result'))
  ) {
    event.preventDefault();
    go(active.value);
  } else if (event.key === 'Tab') {
    const nodes = dialog.value?.querySelectorAll<HTMLElement>('button, input');
    const first = nodes?.[0],
      last = nodes?.[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>
