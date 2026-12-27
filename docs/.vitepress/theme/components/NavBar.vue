<template>
  <header class="site-nav">
    <div class="nav-brand-row">
      <button
        class="icon-button menu-button"
        aria-label="打开组件目录"
        :aria-expanded="menuOpen"
        aria-controls="site-sidebar"
        @click="emit('menu')"
      >
        <Menu :size="20" />
      </button>
      <a class="brand" :href="withBase('/')"><MapleLogo :size="32" /><span>maple-uni</span></a>
      <nav class="primary-nav" aria-label="主导航">
        <a :href="withBase('/guide/getting-started')" :class="{ active: route.path.includes('/guide/') }">指南</a>
        <a :href="withBase('/components/overview')" :class="{ active: route.path.includes('/components/') }">组件</a>
      </nav>
    </div>
    <div class="nav-tools">
      <button class="search-trigger" aria-label="搜索组件" @click="emit('search')">
        <Search :size="16" /><span class="search-label">搜索组件</span><kbd>⌘ K</kbd>
      </button>
      <div class="palette-wrap" @keydown.esc="paletteOpen = false">
        <button
          class="icon-button"
          title="切换主题色"
          aria-label="切换主题色"
          :aria-expanded="paletteOpen"
          aria-controls="theme-palette"
          @click="paletteOpen = !paletteOpen"
        >
          <Palette :size="19" />
        </button>
        <template v-if="paletteOpen"
          ><button class="palette-backdrop" aria-label="关闭主题选择" @click="paletteOpen = false" />
          <div id="theme-palette" class="theme-palette">
            <span class="popover-label">主题色</span
            ><button
              v-for="preset in theme.presets"
              :key="preset.key"
              :aria-pressed="preset.key === theme.state.presetKey"
              @click="
                theme.setPreset(preset.key);
                paletteOpen = false;
              "
            >
              <i :style="{ backgroundColor: preset.color }" />{{ preset.label
              }}<Check v-if="preset.key === theme.state.presetKey" :size="15" />
            </button></div
        ></template>
      </div>
      <button
        class="icon-button"
        :title="theme.state.dark ? '切换浅色模式' : '切换深色模式'"
        :aria-label="theme.state.dark ? '切换浅色模式' : '切换深色模式'"
        @click="theme.toggleDark"
      >
        <Sun v-if="theme.state.dark" :size="19" /><Moon v-else :size="19" />
      </button>
      <a
        class="icon-button source-link"
        :href="SITE_CONFIG.githubUrl"
        target="_blank"
        rel="noreferrer"
        title="查看源码"
        aria-label="查看源码"
        ><Github :size="19"
      /></a>
    </div>
  </header>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, withBase } from 'vitepress';
import { Check, Github, Menu, Moon, Palette, Search, Sun } from 'lucide-vue-next';
import { SITE_CONFIG } from '../../data/site';
import { useThemeState } from '../composables/useThemeState';
import MapleLogo from './MapleLogo.vue';
defineProps<{ menuOpen: boolean }>();
const emit = defineEmits<{ menu: []; search: [] }>();
const route = useRoute();
const theme = useThemeState();
const paletteOpen = ref(false);
</script>
