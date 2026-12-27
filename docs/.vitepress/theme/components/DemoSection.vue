<template>
  <section
    ref="sectionRef"
    :data-scene="sceneId"
    :class="['demo-section', { 'demo-section--highlight': isHighlighted }]"
  >
    <div class="demo-section__head">
      <span class="demo-section__bar" />
      <h4 class="demo-section__title">{{ title }}</h4>
    </div>
    <p v-if="desc" class="demo-section__desc">{{ desc }}</p>
    <div :class="['demo-section__body', { 'demo-section__body--card': card }]">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { useDemoBridge } from '../composables/useDemoBridge';

const props = withDefaults(
  defineProps<{
    sceneId: string;
    title: string;
    desc?: string;
    card?: boolean;
  }>(),
  {
    desc: '',
    card: false,
  }
);

const bridge = useDemoBridge();
const sectionRef = ref<HTMLElement | null>(null);
const isHighlighted = computed(() => bridge.state.activeSceneId === props.sceneId);

watch(
  () => [bridge.state.activeSceneId, bridge.state.locateToken],
  async () => {
    if (!isHighlighted.value) return;
    await nextTick();
    const section = sectionRef.value;
    const scroll = section?.closest<HTMLElement>('.phone-sim__scroll');
    if (!section || !scroll || !isHighlighted.value) return;
    const target =
      scroll.scrollTop +
      section.getBoundingClientRect().top -
      scroll.getBoundingClientRect().top -
      (scroll.clientHeight - section.clientHeight) / 2;
    scroll.scrollTo({
      top: Math.max(0, target),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }
);
</script>

<style lang="scss" scoped>
.demo-section {
  margin-bottom: 20px;
  padding: 4px;
  border-radius: 12px;
  border: 2px solid transparent;
  transition:
    border-color 0.25s ease,
    background-color 0.25s ease;

  &--highlight {
    border-color: var(--m-primary-color);
    background-color: rgb(var(--m-primary-rgb) / 6%);
  }

  &__head {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
  }

  &__bar {
    width: 3px;
    height: 14px;
    border-radius: 99px;
    background-color: var(--m-primary-color);
  }

  &__title {
    margin: 0;
    font-size: 13.5px;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__desc {
    margin: 0 0 8px;
    font-size: 12px;
    color: var(--m-text-color-secondary);
  }

  &__body--card {
    padding: 14px;
    border-radius: 12px;
    background-color: var(--m-bg-color-container);
    border: 1px solid var(--m-border-level-1-color);
  }
}
</style>
