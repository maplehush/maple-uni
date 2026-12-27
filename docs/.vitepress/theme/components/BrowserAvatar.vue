<template>
  <span
    class="browser-avatar"
    :class="shape"
    :style="{ width: `${pixels}px`, height: `${pixels}px` }"
    :aria-label="label || text || '图标头像'"
    ><img v-if="src && !failed" :src="src" :alt="label || '图片头像'" @error="failed = true" /><span v-else-if="text">{{
      text
    }}</span
    ><MIcon v-else :name="icon || 'user'" :size="`${pixels * 0.48}px`" aria-hidden="true"
  /></span>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import MIcon from '../../../../packages/maple-uni/components/m-icon/m-icon.vue';
const props = withDefaults(
  defineProps<{
    src?: string;
    text?: string;
    icon?: string;
    size?: 'small' | 'medium' | 'large';
    shape?: 'circle' | 'square';
    label?: string;
  }>(),
  { size: 'medium', shape: 'circle' }
);
const failed = ref(false);
const pixels = computed(() => ({ small: 32, medium: 42, large: 54 })[props.size]);
watch(
  () => props.src,
  () => {
    failed.value = false;
  }
);
</script>
<style scoped lang="scss">
.browser-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--m-primary-color-light);
  color: var(--m-primary-color);
  font-size: 15px;
  font-weight: 700;
  vertical-align: middle;
}
.browser-avatar.circle {
  border-radius: 50%;
}
.browser-avatar.square {
  border-radius: var(--m-radius-default);
}
.browser-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
