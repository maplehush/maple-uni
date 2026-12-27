<template>
  <div class="browser-swiper" :class="{ card }" :data-current="index">
    <div class="browser-swiper__window">
      <div
        class="browser-swiper__track"
        :style="{ transform: card ? `translateX(${10 - index * 80}%)` : `translateX(${-index * 100}%)` }"
      >
        <button
          v-for="(url, i) in urls"
          :key="url"
          class="browser-swiper__slide"
          :class="{ active: index === i }"
          :tabindex="index === i ? 0 : -1"
          :aria-label="`轮播图 ${i + 1}`"
          @click="emit('select', i)"
        >
          <img :src="url" :alt="`轮播图 ${i + 1}`" />
        </button>
      </div>
    </div>
    <div v-if="indicator === 'fraction'" class="swiper-fraction">{{ index + 1 }} / {{ urls.length }}</div>
    <div v-else class="swiper-indicators" :class="indicator">
      <button
        v-for="(_, i) in urls"
        :key="i"
        :aria-label="`切换到第 ${i + 1} 张`"
        :aria-pressed="index === i"
        @click="index = i"
      />
    </div>
  </div>
  <div class="demo-choices swiper-controls">
    <button @click="move(-1)">上一张</button><button @click="move(1)">下一张</button>
  </div>
  <p class="demo-caption" role="status">当前第 {{ index + 1 }} 张</p>
</template>
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
const props = withDefaults(
  defineProps<{ urls: string[]; autoplay?: boolean; indicator?: 'dots' | 'bars' | 'fraction'; card?: boolean }>(),
  { autoplay: false, indicator: 'dots' }
);
const emit = defineEmits<{ select: [index: number] }>();
const index = ref(0);
let timer: ReturnType<typeof setInterval> | undefined;
let mounted = false;
function move(delta: number) {
  if (props.urls.length) index.value = (index.value + delta + props.urls.length) % props.urls.length;
}
function syncAutoplay() {
  clearInterval(timer);
  timer = undefined;
  if (mounted && props.autoplay && !document.hidden && props.urls.length > 1) timer = setInterval(() => move(1), 1200);
}
watch(() => props.autoplay, syncAutoplay);
onMounted(() => {
  mounted = true;
  syncAutoplay();
  document.addEventListener('visibilitychange', syncAutoplay);
});
onBeforeUnmount(() => {
  mounted = false;
  clearInterval(timer);
  document.removeEventListener('visibilitychange', syncAutoplay);
});
</script>
<style scoped lang="scss">
.browser-swiper {
  position: relative;
}
.browser-swiper__window {
  overflow: hidden;
  border-radius: 10px;
}
.browser-swiper__track {
  display: flex;
  transition: transform 0.36s ease;
}
.browser-swiper__slide {
  display: block;
  flex: 0 0 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.browser-swiper__slide img {
  display: block;
  width: 100%;
  height: 145px;
  object-fit: cover;
  border-radius: 8px;
}
.card .browser-swiper__slide {
  flex-basis: 80%;
  padding: 0 5px;
}
.card img {
  transform: scale(0.92);
  transition: transform 0.36s ease;
}
.card .active img {
  transform: scale(1);
}
.swiper-indicators {
  position: absolute;
  bottom: 12px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 5px;
}
.swiper-indicators button {
  width: 6px;
  height: 6px;
  border-radius: 99px;
  background: rgb(255 255 255 / 50%);
  border: 0;
  padding: 0;
  cursor: pointer;
}
.swiper-indicators button[aria-pressed='true'] {
  background: white;
}
.swiper-indicators.bars button {
  width: 20px;
  height: 3px;
}
.swiper-fraction {
  position: absolute;
  bottom: 10px;
  right: 10px;
  padding: 3px 8px;
  border-radius: 99px;
  background: rgb(0 0 0 / 40%);
  color: white;
  font-size: 11px;
}
.swiper-controls {
  margin: 12px 0 0;
}
</style>
