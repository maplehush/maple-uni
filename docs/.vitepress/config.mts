import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
import { defineConfig } from 'vitepress';
import { SITE_CONFIG } from './data/site';

/** 将组件库样式中的 rpx 按 750 设计稿（2rpx = 1px）换算为浏览器 px */
function postcssRpxToPx() {
  return {
    postcssPlugin: 'maple-rpx-to-px',
    Declaration(decl: { value: string }) {
      if (decl.value && decl.value.includes('rpx')) {
        decl.value = decl.value.replace(/(-?\d*\.?\d+)rpx/g, (_, num) => {
          const px = Number.parseFloat(num) / 2;
          return `${Number(px.toFixed(3))}px`;
        });
      }
    },
  };
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  base: SITE_CONFIG.base,
  cleanUrls: true,
  appearance: false,
  vue: { template: { compilerOptions: { isCustomElement: (tag) => ['view', 'text'].includes(tag) } } },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${SITE_CONFIG.base}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#1677ff' }],
  ],
  markdown: {
    headers: { level: [2, 3] },
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
  },
  vite: {
    plugins: [
      {
        name: 'maple-docs-dev-icon',
        apply: 'serve',
        transformIndexHtml() {
          return [
            {
              tag: 'link',
              attrs: { rel: 'icon', type: 'image/svg+xml', href: `${SITE_CONFIG.base}logo.svg` },
              injectTo: 'head' as const,
            },
          ];
        },
      },
    ],
    resolve: {
      dedupe: ['vue'],
      alias: {
        '@maple-tokens': path.resolve(__dirname, '../../packages/maple-uni/styles/tokens.scss'),
        '@maple-font': path.resolve(__dirname, '../../packages/maple-uni/components/m-icon/font.scss'),
      },
    },
    css: {
      preprocessorOptions: { scss: { api: 'modern' } },
      postcss: {
        plugins: [postcssRpxToPx()],
      },
    },
  },
});
