<template>
  <div class="browser-image" :class="[mode, { round }]" :style="{ height: mode === 'widthFix' ? 'auto' : height }">
    <img
      v-if="src && effective !== 'error'"
      :src="src"
      :alt="alt"
      :class="{ loaded: effective === 'loaded' }"
      @load="status = 'loaded'"
      @error="status = 'error'"
    />
    <div v-if="effective === 'loading'" class="browser-image__loading" role="status" aria-label="图片加载中" />
    <div v-if="effective === 'error' || !src" class="browser-image__error" role="status">
      <MIcon name="image-off" size="22px" aria-hidden="true" /><span>图片加载失败</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import MIcon from '../../../../packages/maple-uni/components/m-icon/m-icon.vue';
const props = withDefaults(
  defineProps<{
    src: string;
    mode?: 'aspectFill' | 'aspectFit' | 'widthFix';
    round?: boolean;
    height?: string;
    alt?: string;
    simulated?: 'loading' | 'error' | 'loaded';
  }>(),
  { mode: 'aspectFill', height: '120px', alt: '示例图片' }
);
const status = ref<'loading' | 'error' | 'loaded'>(props.src ? 'loading' : 'error');
const effective = computed(() => props.simulated || status.value);
watch(
  () => props.src,
  () => {
    status.value = props.src ? 'loading' : 'error';
  }
);
</script>
<style scoped lang="scss">
.browser-image {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  background: var(--m-bg-color-secondarycontainer);
}
.browser-image.round {
  border-radius: 50%;
  aspect-ratio: 1;
}
.browser-image > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.browser-image > img.loaded {
  opacity: 1;
}
.browser-image.aspectFit > img {
  object-fit: contain;
}
.browser-image.widthFix > img {
  height: auto;
}
.browser-image__loading,
.browser-image__error {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 11px;
  color: var(--m-text-color-placeholder);
}
.browser-image__loading {
  background: linear-gradient(
    90deg,
    var(--m-bg-color-secondarycontainer),
    var(--m-bg-color-component),
    var(--m-bg-color-secondarycontainer)
  );
  background-size: 200% 100%;
  animation: image-shimmer 1.5s linear infinite;
}
@keyframes image-shimmer {
  to {
    background-position: -200% 0;
  }
}
</style>
