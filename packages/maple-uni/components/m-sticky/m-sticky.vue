<template>
  <view :class="['m-sticky', customClass]" :style="outerStyle">
    <view :class="['m-sticky__inner', { 'm-sticky__inner--fixed': isFixed }]" :style="innerStyle">
      <slot :is-fixed="isFixed" />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSticky',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import {
  computed,
  type CSSProperties,
  getCurrentInstance,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { getNavMetrics } from '../../common/platform/system';
import { styleToString } from '../../common/utils/unit';

export interface MStickyProps {
  offsetTop?: number;
  useNavbarOffset?: boolean;
  zIndex?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MStickyProps>(), {
  offsetTop: 0,
  useNavbarOffset: false,
  zIndex: 80,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  change: [payload: { isFixed: boolean }];
}>();

const instance = getCurrentInstance();
const metrics = getNavMetrics();

const isFixed = ref(false);
const boxHeight = ref(0);
const boxWidth = ref(0);
const boxLeft = ref(0);

let observer: ReturnType<typeof uni.createIntersectionObserver> | null = null;
let setupSequence = 0;

const resolvedTop = computed(() => (props.useNavbarOffset ? metrics.totalHeight + props.offsetTop : props.offsetTop));

const outerStyle = computed(() => {
  const parts: string[] = [];
  if (isFixed.value && boxHeight.value > 0) {
    parts.push(`height: ${boxHeight.value}px;`);
  }
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});

const innerStyle = computed(() => {
  if (!isFixed.value) return '';
  const parts = [`top: ${resolvedTop.value}px;`, `z-index: ${props.zIndex};`];
  if (boxWidth.value > 0) {
    parts.push(`left: ${boxLeft.value}px;`, `width: ${boxWidth.value}px;`);
  } else {
    parts.push('left: 0;', 'right: 0;');
  }
  return parts.join(' ');
});

function measureBox(): Promise<void> {
  return new Promise((resolve) => {
    if (!instance?.proxy) {
      resolve();
      return;
    }
    uni
      .createSelectorQuery()
      .in(instance.proxy)
      .select('.m-sticky')
      .boundingClientRect((rect) => {
        const r = Array.isArray(rect) ? rect[0] : rect;
        if (
          r &&
          typeof r.height === 'number' &&
          r.height > 0 &&
          typeof r.width === 'number' &&
          typeof r.left === 'number'
        ) {
          boxHeight.value = Math.ceil(r.height);
          boxWidth.value = Math.ceil(r.width);
          boxLeft.value = Math.round(r.left);
        }
        resolve();
      })
      .exec();
  });
}

function disconnectObserver() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
}

async function setupObserver() {
  const sequence = ++setupSequence;
  disconnectObserver();
  await nextTick();
  if (sequence !== setupSequence) return;
  await measureBox();
  if (sequence !== setupSequence || !instance?.proxy) return;

  observer = uni.createIntersectionObserver(instance.proxy, {
    thresholds: [0, 1],
  });

  observer.relativeToViewport({ top: -(resolvedTop.value + 1) }).observe('.m-sticky', async (res) => {
    if (sequence !== setupSequence) return;
    const nextFixed = res.boundingClientRect.top <= resolvedTop.value + 1;
    if (nextFixed && boxHeight.value === 0) {
      await measureBox();
    }
    if (sequence !== setupSequence) return;
    if (nextFixed !== isFixed.value) {
      isFixed.value = nextFixed;
      emit('change', { isFixed: nextFixed });
    }
  });
}

onMounted(setupObserver);
watch(resolvedTop, setupObserver);
onBeforeUnmount(() => {
  setupSequence += 1;
  disconnectObserver();
});
</script>

<style lang="scss">
.m-sticky {
  width: 100%;
  box-sizing: border-box;

  &__inner {
    width: 100%;
    box-sizing: border-box;

    &--fixed {
      position: fixed;
    }
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
