<template>
  <aside id="site-sidebar" class="site-sidebar" :class="{ 'is-open': open }" aria-label="文档目录">
    <div class="sidebar-top">
      <a :href="withBase('/components/overview')" :class="{ active: isActive('/components/overview') }"
        ><LayoutGrid :size="16" />组件总览<span class="count">{{ CATALOG_STATS.docEntryCount }}</span></a
      ><a :href="withBase('/guide/changelog')" :class="{ active: isActive('/guide/changelog') }"
        ><History :size="16" />更新日志<span class="version">v{{ CATALOG_STATS.version }}</span></a
      >
    </div>
    <div class="sidebar-guides">
      <span class="sidebar-label">开始使用</span
      ><a
        v-for="guide in guides"
        :key="guide.path"
        :href="withBase(guide.path)"
        :class="{ active: isActive(guide.path) }"
        >{{ guide.title }}</a
      >
    </div>
    <label class="sidebar-filter"
      ><Search :size="15" /><input v-model="query" aria-label="过滤组件目录" placeholder="查找组件…" /><span>{{
        CATALOG_STATS.docEntryCount
      }}</span></label
    >
    <div v-for="category in categories" :key="category.key" class="sidebar-group">
      <h3>
        {{ category.title }}<span>{{ category.items.length }}</span>
      </h3>
      <a
        v-for="item in category.items"
        :key="item.id"
        :href="withBase(item.link)"
        :class="{ active: isActive(item.link) }"
        :aria-current="isActive(item.link) ? 'page' : undefined"
        ><span>{{ item.name }}</span
        ><small>{{ item.title }}</small></a
      >
    </div>
    <p v-if="!categories.length" class="sidebar-empty">没有匹配的组件</p>
  </aside>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, withBase } from 'vitepress';
import { History, LayoutGrid, Search } from 'lucide-vue-next';
import { CATALOG_STATS, DOC_CATEGORIES } from '../../data/catalog.generated';
defineProps<{ open: boolean }>();
const route = useRoute();
const query = ref('');
const guides = [
  { path: '/guide/getting-started', title: '快速开始' },
  { path: '/guide/theming', title: '主题定制' },
  { path: '/guide/icons', title: '图标指南' },
  { path: '/guide/utils', title: '工具函数与 Composables' },
  { path: '/guide/platform', title: '平台适配' },
];
const categories = computed(() => {
  const q = query.value.trim().toLowerCase();
  return DOC_CATEGORIES.map((category) => ({
    ...category,
    items: category.items.filter((item) =>
      `${item.name} ${item.title} ${item.tag} ${item.desc}`.toLowerCase().includes(q)
    ),
  })).filter((category) => category.items.length);
});
function isActive(path: string) {
  return route.path.replace(/\/$/, '') === withBase(path).replace(/\/$/, '');
}
</script>
