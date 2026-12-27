<template>
  <view :class="['m-swiper', customClass]" :style="wrapStyle">
    <swiper
      class="m-swiper__native"
      :current="currentIndex"
      :autoplay="autoplay"
      :interval="interval"
      :duration="duration"
      :circular="circular"
      @change="onChange"
    >
      <swiper-item v-for="(item, index) in list" :key="index" class="m-swiper__item" @click="onItemClick(item, index)">
        <image class="m-swiper__img" :src="item" mode="aspectFill" />
      </swiper-item>
    </swiper>

    <view v-if="indicator === 'dots' && list.length > 1" class="m-swiper__dots">
      <view
        v-for="(_, idx) in list"
        :key="idx"
        :class="['m-swiper__dot', { 'm-swiper__dot--active': idx === currentIndex }]"
      />
    </view>

    <view v-else-if="indicator === 'fraction' && list.length > 1" class="m-swiper__fraction">
      {{ currentIndex + 1 }} / {{ list.length }}
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSwiper',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref, watch } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';

export interface MSwiperProps {
  list?: string[];
  current?: number;
  height?: string | number;
  radius?: string | number;
  autoplay?: boolean;
  interval?: number;
  duration?: number;
  circular?: boolean;
  indicator?: 'dots' | 'fraction' | 'none';
  preview?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSwiperProps>(), {
  list: () => [],
  current: 0,
  height: '320rpx',
  radius: '20rpx',
  autoplay: true,
  interval: 4000,
  duration: 360,
  circular: true,
  indicator: 'dots',
  preview: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  change: [payload: { current: number }];
  click: [payload: { index: number; src: string }];
}>();

const currentIndex = ref(props.current);

watch(
  () => props.current,
  (val) => {
    currentIndex.value = val;
  }
);

const wrapStyle = computed(() => {
  const parts = [
    `height: ${addUnit(props.height) || '320rpx'};`,
    `border-radius: ${addUnit(props.radius) || '20rpx'};`,
  ];
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});

function onChange(event: unknown) {
  const cur = (event as { detail?: { current?: number } })?.detail?.current ?? 0;
  currentIndex.value = cur;
  emit('change', { current: cur });
}

function onItemClick(src: string, index: number) {
  emit('click', { index, src });
  if (props.preview && props.list.length > 0) {
    uni.previewImage({
      current: src,
      urls: props.list,
    });
  }
}
</script>

<style lang="scss">
.m-swiper {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: var(--m-bg-color-secondarycontainer);

  &__native,
  &__item,
  &__img {
    width: 100%;
    height: 100%;
    display: block;
  }

  &__dots {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 18rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10rpx;
  }

  &__dot {
    width: 12rpx;
    height: 12rpx;
    border-radius: var(--m-radius-round);
    background-color: rgb(255 255 255 / 55%);
    transition:
      width var(--m-duration-fast, 160ms) ease,
      background-color var(--m-duration-fast, 160ms) ease;

    &--active {
      width: 28rpx;
      background-color: #fff;
    }
  }

  &__fraction {
    position: absolute;
    right: 20rpx;
    bottom: 18rpx;
    padding: 4rpx 16rpx;
    border-radius: var(--m-radius-round);
    background-color: rgb(0 0 0 / 48%);
    color: #fff;
    font-size: 20rpx;
    font-weight: 600;
  }
}
</style>
