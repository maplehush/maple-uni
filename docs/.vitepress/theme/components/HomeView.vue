<template>
  <main id="main-content" class="home-view">
    <section class="hero">
      <div class="hero-glow" />
      <div class="hero-badge">
        <span class="status-dot" />Uni-app Vue 3<span>·</span>{{ CATALOG_STATS.docEntryCount }} 套组件<span>·</span>微信
        & 支付宝小程序
      </div>
      <div class="hero-brand">
        <MapleLogo :size="62" />
        <h1>maple-uni<span class="hero-period">.</span></h1>
      </div>
      <h2>让每一个小程序，<br class="mobile-break" />都有细腻的好体验。</h2>
      <p>轻量、清晰、自然。一套面向 Vue 3 的现代组件，<br />从设计 Token 到业务交互，为你的下一次创作准备就绪。</p>
      <div class="hero-actions">
        <a class="doc-button primary" :href="withBase('/guide/getting-started')">快速开始<ArrowRight :size="17" /></a
        ><a class="doc-button" :href="withBase('/components/overview')">浏览组件<LayoutGrid :size="17" /></a>
      </div>
      <div class="hero-footnote">
        <span>v{{ CATALOG_STATS.version }}</span
        ><i />TypeScript 严格模式<i />按需引入
      </div>
    </section>
    <div class="bento-grid">
      <section class="bento-card theme-card">
        <div class="card-eyebrow">
          <span class="tiny-icon"><Palette :size="17" /></span>DESIGNED TO ADAPT
        </div>
        <h3>你的品牌，自然融入。</h3>
        <p>三级 CSS Token 主题引擎，从一抹主色到全站体验。</p>
        <div class="theme-play-controls">
          <div class="swatches">
            <button
              v-for="preset in theme.presets"
              :key="preset.key"
              :style="{ '--swatch': preset.color }"
              :class="{ selected: preset.key === theme.state.presetKey }"
              :title="preset.label"
              :aria-label="`使用${preset.label}主题`"
              :aria-pressed="preset.key === theme.state.presetKey"
              @click="theme.setPreset(preset.key)"
            >
              <Check v-if="preset.key === theme.state.presetKey" :size="15" />
            </button>
          </div>
          <button class="preview-mode" @click="theme.toggleDark">
            <Moon v-if="!theme.state.dark" :size="15" /><Sun v-else :size="15" />{{
              theme.state.dark ? '深色模式' : '浅色模式'
            }}
          </button>
        </div>
        <MConfigProvider
          :theme="theme.state.dark ? 'dark' : 'light'"
          :theme-vars="theme.themeVars.value"
          custom-class="live-preview"
          ><div class="live-preview__top">
            <span class="preview-avatar"><MapleLogo :size="24" /></span>
            <div><strong>你好，Maple</strong><small>一点细节，一份好体验</small></div>
            <span class="preview-tag">{{ theme.currentPreset.value.label }}</span>
          </div>
          <div class="live-preview__actions">
            <MButton color="primary" size="small" @click="clicks += 1">{{
              clicks ? `已体验 ${clicks} 次` : '体验主题按钮'
            }}</MButton><MButton color="primary" variant="outlined" size="small" @click="clicks = 0">重置</MButton>
          </div></MConfigProvider
        >
        <pre class="theme-code"><code>&lt;m-config-provider :theme="'{{ theme.state.dark ? 'dark' : 'light' }}'"
  :theme-vars="{ primaryColor: '{{ theme.currentPreset.value.color }}', primaryRgb: '{{ theme.currentPreset.value.rgb }}' }"&gt;</code></pre>
      </section>
      <section class="bento-card engineering-card">
        <div class="card-eyebrow">
          <span class="tiny-icon"><Boxes :size="17" /></span>BUILT FOR REAL PROJECTS
        </div>
        <h3>轻量的外表，扎实的内核。</h3>
        <p>真实源码，真实数据。把复杂留给组件，把专注留给产品。</p>
        <div class="stats-grid">
          <div>
            <strong>{{ CATALOG_STATS.docEntryCount }}<small>套</small></strong
            ><span>文档主入口</span>
          </div>
          <div>
            <strong>{{ CATALOG_STATS.componentDirCount }}<small>个</small></strong
            ><span>真实组件目录</span>
          </div>
          <div>
            <strong>{{ CATALOG_STATS.categoryCount }}<small>类</small></strong
            ><span>完整能力分类</span>
          </div>
          <div>
            <strong class="strict-word">strict<Check :size="17" /></strong><span>TypeScript 类型约束</span>
          </div>
        </div>
        <div class="loading-demo">
          <button class="doc-button" :disabled="loading" @click="tryLoading">
            <LoaderCircle v-if="loading" class="spin" :size="16" /><Zap v-else :size="16" />{{
              loading ? '正在加载…' : '体验加载状态'
            }}</button
          ><span role="status">{{
            loading ? '稍等片刻，好体验正在抵达' : completed ? '加载完成，可以再次体验' : '点击，感受一个完整的交互'
          }}</span>
        </div>
      </section>
    </div>
    <section class="capabilities">
      <div class="section-heading">
        <div class="eyebrow">EVERY DETAIL MATTERS</div>
        <h2>从基础到完整，刚刚好。</h2>
        <p>六组核心能力，让设计与开发在同一条线上。</p>
      </div>
      <div class="capability-grid">
        <a v-for="feature in features" :key="feature.title" :href="withBase(feature.href)"
          ><span class="feature-icon"><component :is="feature.icon" :size="21" /></span>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.desc }}</p>
          <ArrowUpRight class="feature-arrow" :size="16"
        /></a>
      </div>
    </section>
    <footer class="home-footer">
      <div class="brand"><MapleLogo :size="25" />maple-uni</div>
      <span>为每一个认真打磨的产品而做。</span
      ><a :href="SITE_CONFIG.weappDocsUrl" target="_blank" rel="noreferrer">Maple Weapp <ArrowUpRight :size="13" /></a>
    </footer>
  </main>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { withBase } from 'vitepress';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Code2,
  FormInput,
  Layers,
  LayoutGrid,
  LoaderCircle,
  MessageCircle,
  Moon,
  Palette,
  Smartphone,
  Sun,
  Waypoints,
  Zap,
} from 'lucide-vue-next';
import MConfigProvider from '../../../../packages/maple-uni/components/m-config-provider/m-config-provider.vue';
import MButton from '../../../../packages/maple-uni/components/m-button/m-button.vue';
import { CATALOG_STATS } from '../../data/catalog.generated';
import { SITE_CONFIG } from '../../data/site';
import { useThemeState } from '../composables/useThemeState';
import MapleLogo from './MapleLogo.vue';
const theme = useThemeState();
const clicks = ref(0);
const loading = ref(false);
const completed = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;
function tryLoading() {
  if (loading.value) return;
  loading.value = true;
  completed.value = false;
  timer = setTimeout(() => {
    loading.value = false;
    completed.value = true;
  }, 900);
}
onBeforeUnmount(() => clearTimeout(timer));
const features = [
  {
    icon: Smartphone,
    title: '为双小程序而生',
    desc: '面向微信与支付宝，关注平台差异和原生交互边界。',
    href: '/guide/platform',
  },
  {
    icon: Code2,
    title: 'Vue 3，开箱即用',
    desc: 'TypeScript 严格类型与 easycom，让引入轻松一些。',
    href: '/guide/getting-started',
  },
  { icon: Layers, title: '三级 Token 主题', desc: '品牌、语义与组件变量，承接你的设计语言。', href: '/guide/theming' },
  { icon: FormInput, title: '完整表单体验', desc: '从输入与选择，到布局、校验和状态反馈。', href: '/components/form' },
  {
    icon: Waypoints,
    title: '自然的导航与滚动',
    desc: '顶栏、分类、吸顶与分页，串起完整内容体验。',
    href: '/components/paging-list',
  },
  {
    icon: MessageCircle,
    title: '恰到好处的反馈',
    desc: '轻提示、弹出层、骨架与空态，让过程更明确。',
    href: '/components/toast',
  },
];
</script>
