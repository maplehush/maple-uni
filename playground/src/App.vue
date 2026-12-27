<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app';

onLaunch(() => {
  console.log('[maple-uni] Playground launched');
});
</script>

<style lang="scss">
@use 'maple-uni/styles/tokens';
@use 'maple-uni/styles/motion';

page {
  background-color: var(--m-bg-color-page);
  color: var(--m-text-color-primary);
  font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
}
</style>
