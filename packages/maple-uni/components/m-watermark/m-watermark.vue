<template>
  <view :class="['m-watermark-wrap', customClass]" :style="mergedStyle">
    <slot />
    <view :class="['m-watermark__layer', { 'm-watermark__layer--fullscreen': fullPage }]" :style="layerStyle">
      <view v-for="idx in tileCount" :key="idx" class="m-watermark__tile" :style="tileStyle">
        <text class="m-watermark__text">{{ content }}</text>
        <text v-if="subContent" class="m-watermark__sub">{{ subContent }}</text>
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MWatermark',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { styleToString } from '../../common/utils/unit';

export interface MWatermarkProps {
  content?: string;
  subContent?: string;
  fullPage?: boolean;
  rotate?: number;
  opacity?: number;
  zIndex?: number;
  columns?: number;
  rows?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MWatermarkProps>(), {
  content: 'Maple Uni',
  subContent: '',
  fullPage: false,
  rotate: -22,
  opacity: 0.14,
  zIndex: 40,
  columns: 3,
  rows: 6,
  customClass: '',
  customStyle: '',
});

const tileCount = computed(() => Math.max(1, props.columns * props.rows));
const mergedStyle = computed(() => styleToString(props.customStyle));

const layerStyle = computed(() => {
  return [
    `z-index: ${props.zIndex};`,
    `opacity: ${props.opacity};`,
    `grid-template-columns: repeat(${Math.max(1, props.columns)}, minmax(0, 1fr));`,
  ].join(' ');
});

const tileStyle = computed(() => `transform: rotate(${props.rotate}deg);`);
</script>

<style lang="scss">
.m-watermark-wrap {
  position: relative;
  overflow: hidden;
}

.m-watermark__layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  display: grid;
  align-content: space-around;
  justify-items: center;
  overflow: hidden;

  &--fullscreen {
    position: fixed;
  }
}

.m-watermark__tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24rpx 8rpx;
  color: var(--m-text-color-primary);
  white-space: nowrap;
}

.m-watermark__text {
  font-size: 26rpx;
  font-weight: 600;
}

.m-watermark__sub {
  margin-top: 4rpx;
  font-size: 20rpx;
}
</style>
