<template>
  <view class="m-index-list" :style="wrapStyle">
    <scroll-view
      class="m-index-list__scroll"
      :scroll-y="true"
      :scroll-into-view="targetAnchor"
      :scroll-with-animation="false"
    >
      <view v-for="group in groups" :id="`m-idx-${group.index}`" :key="group.index" class="m-index-list__group">
        <view :class="['m-index-list__anchor', { 'm-index-list__anchor--sticky': sticky }]">
          {{ group.title || group.index }}
        </view>
        <view
          v-for="(item, iIdx) in group.items"
          :key="iIdx"
          class="m-index-list__item"
          hover-class="m-index-list__item--hover"
          @click="emit('select', { index: group.index, item })"
        >
          <text class="m-index-list__label">{{ item.label }}</text>
          <text v-if="item.desc" class="m-index-list__desc">{{ item.desc }}</text>
        </view>
      </view>
    </scroll-view>

    <view
      class="m-index-list__sidebar"
      @touchstart.stop="onBarTouchStart"
      @touchmove.stop.prevent="onBarTouchMove"
      @touchend="onBarTouchEnd"
      @touchcancel="onBarTouchEnd"
    >
      <view
        v-for="group in groups"
        :key="group.index"
        :class="['m-index-list__letter', { 'm-index-list__letter--active': activeIndex === group.index }]"
        @click.stop="jumpTo(group.index)"
      >
        {{ group.index }}
      </view>
    </view>

    <view v-if="bubbleLetter" class="m-index-list__bubble">{{ bubbleLetter }}</view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MIndexList',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, getCurrentInstance, onBeforeUnmount, ref } from 'vue';
import { addUnit } from '../../common/utils/unit';
import type { MIndexListGroup, MIndexListProps } from './types';

const props = withDefaults(defineProps<MIndexListProps>(), {
  groups: () => [],
  height: '680rpx',
  sticky: true,
  vibrate: true,
});

const emit = defineEmits<{
  select: [payload: { index: string; item: MIndexListGroup['items'][number] }];
}>();

const instance = getCurrentInstance();
const activeIndex = ref(props.groups[0]?.index || '');
const targetAnchor = ref('');
const bubbleLetter = ref('');

let bubbleTimer: ReturnType<typeof setTimeout> | null = null;
let barTop = 0;
let barHeight = 0;

const wrapStyle = computed(() => `height: ${addUnit(props.height) || '680rpx'};`);

function triggerHaptic() {
  if (!props.vibrate) return;
  try {
    uni.vibrateShort({ type: 'light' });
  } catch {
    // 模拟器忽略
  }
}

function jumpTo(letter: string, autoHide = true) {
  if (!letter) return;
  if (activeIndex.value !== letter) {
    activeIndex.value = letter;
    targetAnchor.value = `m-idx-${letter}`;
    triggerHaptic();
  }
  bubbleLetter.value = letter;
  if (bubbleTimer) clearTimeout(bubbleTimer);
  if (autoHide) {
    bubbleTimer = setTimeout(() => {
      bubbleLetter.value = '';
    }, 520);
  }
}

function pickByClientY(clientY: number) {
  if (barHeight <= 0 || props.groups.length === 0) return;
  const ratio = Math.min(0.999, Math.max(0, (clientY - barTop) / barHeight));
  const idx = Math.floor(ratio * props.groups.length);
  const target = props.groups[idx];
  if (target) jumpTo(target.index, false);
}

function onBarTouchStart(event: unknown) {
  const clientY = (event as { touches?: Array<{ clientY: number }> })?.touches?.[0]?.clientY ?? 0;
  if (!instance?.proxy) return;
  uni
    .createSelectorQuery()
    .in(instance.proxy)
    .select('.m-index-list__sidebar')
    .boundingClientRect((rect) => {
      const r = Array.isArray(rect) ? rect[0] : rect;
      if (!r || !r.height) return;
      barTop = r.top ?? 0;
      barHeight = r.height;
      pickByClientY(clientY);
    })
    .exec();
}

function onBarTouchMove(event: unknown) {
  const clientY = (event as { touches?: Array<{ clientY: number }> })?.touches?.[0]?.clientY ?? 0;
  pickByClientY(clientY);
}

function onBarTouchEnd() {
  if (bubbleTimer) clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => {
    bubbleLetter.value = '';
  }, 420);
}

onBeforeUnmount(() => {
  if (bubbleTimer) clearTimeout(bubbleTimer);
});
</script>

<style lang="scss">
.m-index-list {
  position: relative;
  width: 100%;
  background-color: var(--m-bg-color-container);
  overflow: hidden;

  &__scroll {
    width: 100%;
    height: 100%;
  }

  &__anchor {
    padding: 14rpx 32rpx;
    font-size: 24rpx;
    font-weight: 700;
    color: var(--m-text-color-secondary);
    background-color: var(--m-bg-color-page);
    border-bottom: 1rpx solid var(--m-border-level-1-color);

    &--sticky {
      position: sticky;
      top: 0;
      z-index: 3;
    }
  }

  &__item {
    padding: 26rpx 64rpx 26rpx 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 28rpx;
    color: var(--m-text-color-primary);
    border-bottom: 1rpx solid var(--m-border-level-1-color);

    &:last-child {
      border-bottom: none;
    }

    &--hover {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }

  &__desc {
    font-size: 22rpx;
    color: var(--m-text-color-secondary);
  }

  &__sidebar {
    position: absolute;
    right: 8rpx;
    top: 50%;
    transform: translateY(-50%);
    z-index: 5;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4rpx;
    padding: 8rpx 4rpx;
  }

  &__letter {
    width: 34rpx;
    height: 34rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20rpx;
    font-weight: 600;
    color: var(--m-text-color-secondary);

    &--active {
      background-color: var(--m-primary-color);
      color: #fff;
    }
  }

  &__bubble {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 116rpx;
    height: 116rpx;
    transform: translate(-50%, -50%);
    border-radius: 26rpx;
    background-color: rgb(24 26 32 / 78%);
    backdrop-filter: blur(12px);
    color: #fff;
    font-size: 48rpx;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 10;
  }
}
</style>
