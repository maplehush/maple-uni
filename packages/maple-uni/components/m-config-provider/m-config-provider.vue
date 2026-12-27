<template>
  <view :class="['m-config-provider', `m-theme-${theme}`, customClass]" :style="mergedStyle">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MConfigProvider',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, watchEffect } from 'vue';
import { type MThemeMode, updatePortalTheme } from '../../common/composables/usePortalTheme';
import { styleToString } from '../../common/utils/unit';

export interface MConfigProviderProps {
  theme?: MThemeMode;
  themeVars?: Record<string, string | number>;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MConfigProviderProps>(), {
  theme: 'light',
  themeVars: () => ({}),
  customClass: '',
  customStyle: '',
});

const varsStyle = computed(() => {
  const entries = Object.entries(props.themeVars || {});
  if (entries.length === 0) return '';
  return entries
    .map(([key, val]) => {
      const cssVar = key.startsWith('--') ? key : `--m-${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;
      return `${cssVar}: ${val};`;
    })
    .join(' ');
});

const mergedStyle = computed(() => {
  const extra = styleToString(props.customStyle);
  return `${varsStyle.value} ${extra}`.trim();
});

watchEffect(() => {
  updatePortalTheme(props.theme, varsStyle.value);
});
</script>

<style lang="scss">
.m-config-provider {
  min-height: 100%;
  background-color: var(--m-bg-color-page);
  color: var(--m-text-color-primary);
  box-sizing: border-box;
}
</style>
