<template>
  <svg :width="size" :height="size" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect x="10" y="10" width="20" height="44" rx="10" fill="#1677FF" />
    <rect x="34" y="10" width="20" height="22" rx="10" fill="#FA541C" />
    <rect x="34" y="36" width="20" height="18" rx="9" fill="#1677FF" fill-opacity="0.22" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 28 });
</script>
