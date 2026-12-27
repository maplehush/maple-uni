import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import DemoCard from './components/DemoCard.vue';
import PlatformTable from './components/PlatformTable.vue';
import './styles/index.scss';
export default {
  Layout,
  enhanceApp({ app }) {
    app.component('DemoCard', DemoCard);
    app.component('PlatformTable', PlatformTable);
  },
} satisfies Theme;
