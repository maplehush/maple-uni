<template>
  <a class="skip-link" href="#main-content">跳到正文</a>
  <NavBar :menu-open="menuOpen" @menu="menuOpen = !menuOpen" @search="searchOpen = true" />
  <button
    v-if="menuOpen"
    class="drawer-backdrop sidebar-backdrop"
    aria-label="关闭组件目录"
    @click="menuOpen = false"
  />
  <SidebarNav v-if="!isHome || menuOpen" :open="menuOpen" />
  <HomeView v-if="isHome" />
  <main v-else-if="frontmatter.layout === 'overview'" id="main-content" class="overview-main"><OverviewView /></main>
  <main v-else id="main-content" class="doc-main">
    <div class="doc-grid" :class="{ 'has-phone': isComponent }">
      <article class="doc-article">
        <details v-if="headers.length" class="inline-toc">
          <summary>本页目录</summary>
          <a v-for="header in headers" :key="header.slug" :href="`#${header.slug}`">{{ header.title }}</a>
        </details>
        <Content class="doc-prose" />
      </article>
      <aside v-if="headers.length" class="doc-toc" aria-label="本页目录">
        <span>本页目录</span
        ><a v-for="header in headers" :key="header.slug" :href="`#${header.slug}`">{{ header.title }}</a>
      </aside>
      <aside v-if="isComponent" id="phone-preview" class="phone-area" :class="{ 'is-open': phoneOpen }">
        <div v-if="phoneOpen" class="phone-toolbar">
          <span>交互预览</span
          ><button class="icon-button" aria-label="关闭演示" @click="bridge.closeDrawer()"><X :size="18" /></button>
        </div>
        <div class="phone-area__sticky">
          <PhoneSimulator
            :category-key="component?.category || 'basic'"
            :component-slug="component?.id || String(frontmatter.component)"
            :page-title="component ? `${component.name} ${component.title}` : page.title"
          />
        </div>
      </aside>
    </div>
    <footer class="doc-footer">
      <span>maple-uni · v{{ CATALOG_STATS.version }}</span
      ><a :href="withBase('/guide/platform')">了解平台适配边界<ArrowUpRight :size="13" /></a>
    </footer>
  </main>
  <button
    v-if="isComponent"
    class="phone-fab doc-button primary"
    :aria-expanded="phoneOpen"
    aria-controls="phone-preview"
    @click="bridge.openDrawer()"
  >
    <Smartphone :size="17" />查看演示
  </button>
  <button v-if="phoneOpen" class="drawer-backdrop" aria-label="关闭演示" @click="bridge.closeDrawer()" />
  <SearchModal v-model:open="searchOpen" />
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Content, useData, useRoute, withBase } from 'vitepress';
import { ArrowUpRight, Smartphone, X } from 'lucide-vue-next';
import { CATALOG_STATS, DOC_COMPONENTS } from '../data/catalog.generated';
import NavBar from './components/NavBar.vue';
import SidebarNav from './components/SidebarNav.vue';
import SearchModal from './components/SearchModal.vue';
import HomeView from './components/HomeView.vue';
import OverviewView from './components/OverviewView.vue';
import PhoneSimulator from './components/PhoneSimulator.vue';
import { useDemoBridge } from './composables/useDemoBridge';
const { frontmatter, page } = useData();
const route = useRoute();
const bridge = useDemoBridge();
const isHome = computed(() => frontmatter.value.layout === 'home');
const isComponent = computed(() => Boolean(frontmatter.value.component));
const component = computed(() => DOC_COMPONENTS.find((item) => item.id === frontmatter.value.component));
const headers = computed(() => page.value.headers || []);
const menuOpen = ref(false),
  phoneOpen = computed({
    get: () => bridge.state.drawerOpen,
    set: (open) => {
      if (open) bridge.openDrawer();
      else bridge.closeDrawer();
    },
  }),
  searchOpen = ref(false);
watch(
  () => route.path,
  () => {
    menuOpen.value = false;
    bridge.closeDrawer(false);
    bridge.resetDemo();
  }
);
watch([menuOpen, phoneOpen, searchOpen], ([menu, phone, search]) => {
  if (typeof document !== 'undefined') document.body.style.overflow = menu || phone || search ? 'hidden' : '';
});
function onEscape(event: KeyboardEvent) {
  if (event.defaultPrevented) return;
  if (event.key === 'Escape') {
    menuOpen.value = false;
    phoneOpen.value = false;
  }
}
function onResize() {
  if (window.innerWidth >= 1200) bridge.closeDrawer(false);
}
onMounted(() => {
  window.addEventListener('keydown', onEscape);
  window.addEventListener('resize', onResize);
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onEscape);
  window.removeEventListener('resize', onResize);
  bridge.closeDrawer(false);
  bridge.resetDemo();
  document.body.style.overflow = '';
});
</script>
