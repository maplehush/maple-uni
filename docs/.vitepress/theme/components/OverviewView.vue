<template>
  <div class="overview-head">
    <div class="eyebrow">COMPONENTS</div>
    <h1>一套组件，构建完整体验。</h1>
    <p>
      {{ CATALOG_STATS.categoryCount }} 大分类 · {{ CATALOG_STATS.docEntryCount }} 个文档主入口 ·
      {{ CATALOG_STATS.componentDirCount }} 个真实组件目录
    </p>
    <label class="overview-search"
      ><Search :size="18" /><input v-model="query" aria-label="筛选组件" placeholder="搜索组件名称、标签或描述…" /><span
        >{{ resultCount }} 项</span
      ></label
    >
    <p class="metric-note">父子组件共用一个文档入口，因此组件目录数与文档主入口数分别统计。</p>
  </div>
  <section v-for="category in categories" :key="category.key" class="overview-section">
    <header>
      <h2>{{ category.title }}</h2>
      <span>{{ category.items.length }}</span>
      <p>{{ category.desc }}</p>
    </header>
    <div class="component-wall">
      <a v-for="item in category.items" :key="item.id" class="component-tile" :href="withBase(item.link)"
        ><div>
          <strong>{{ item.name }}</strong><ArrowUpRight :size="16" />
        </div>
        <span>{{ item.title }}</span><code>{{ item.tag }}</code>
        <p>{{ item.desc }}</p></a
      >
    </div>
  </section>
  <div v-if="!resultCount" class="overview-empty">没有匹配的组件，换个关键词试试。</div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import { withBase } from 'vitepress';
import { ArrowUpRight, Search } from 'lucide-vue-next';
import { CATALOG_STATS, DOC_CATEGORIES } from '../../data/catalog.generated';
const query = ref('');
const categories = computed(() => {
  const q = query.value.trim().toLowerCase();
  return DOC_CATEGORIES.map((category) => ({
    ...category,
    items: category.items.filter((item) =>
      `${item.name} ${item.title} ${item.tag} ${item.desc}`.toLowerCase().includes(q)
    ),
  })).filter((category) => category.items.length);
});
const resultCount = computed(() => categories.value.reduce((sum, category) => sum + category.items.length, 0));
</script>
