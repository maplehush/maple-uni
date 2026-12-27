<template>
  <span
    ><template v-for="(part, index) in parts" :key="index"
      ><mark v-if="part.match">{{ part.text }}</mark
      ><template v-else>{{ part.text }}</template></template
    ></span
  >
</template>
<script setup lang="ts">
import { computed } from 'vue';
const props = defineProps<{ text: string; query: string }>();
const parts = computed(() => {
  const needle = props.query.trim().toLowerCase();
  if (!needle) return [{ text: props.text, match: false }];
  const chunks: Array<{ text: string; match: boolean }> = [];
  let start = 0;
  while (start < props.text.length) {
    const index = props.text.toLowerCase().indexOf(needle, start);
    if (index < 0) {
      chunks.push({ text: props.text.slice(start), match: false });
      break;
    }
    if (index > start) chunks.push({ text: props.text.slice(start, index), match: false });
    chunks.push({ text: props.text.slice(index, index + needle.length), match: true });
    start = index + needle.length;
  }
  return chunks;
});
</script>
