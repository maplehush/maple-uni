<template>
  <view
    :class="[
      'm-slider',
      { 'm-slider--disabled': disabled, 'm-slider--tooltip-always': tooltip === 'always' },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <view
      class="m-slider__track-wrap"
      @touchstart="onTouchStart"
      @touchmove.stop.prevent="onTouchMove"
      @touchend="onTouchEnd"
      @touchcancel="onTouchEnd"
      @click="onTrackClick"
    >
      <view class="m-slider__rail">
        <view class="m-slider__bar" :style="barStyle" />
      </view>

      <view class="m-slider__thumb-wrap" :style="{ left: `${percent}%` }">
        <view v-if="tooltip !== 'never'" :class="['m-slider__tooltip', { 'm-slider__tooltip--visible': showTooltip }]">
          <text class="m-slider__tooltip-text">{{ modelValue }}</text>
          <view v-if="tooltipArrow" class="m-slider__tooltip-arrow" />
        </view>
        <view class="m-slider__thumb" :style="thumbStyle" />
      </view>
    </view>

    <text v-if="showValue" class="m-slider__value">{{ modelValue }}</text>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSlider',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, getCurrentInstance, ref } from 'vue';
import { styleToString } from '../../common/utils/unit';

export type MSliderTooltipMode = 'always' | 'dragging' | 'never';

export interface MSliderProps {
  modelValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showValue?: boolean;
  tooltip?: MSliderTooltipMode;
  tooltipArrow?: boolean;
  activeColor?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSliderProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  showValue: false,
  tooltip: 'dragging',
  tooltipArrow: true,
  activeColor: '',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
}>();

const instance = getCurrentInstance();
const dragging = ref(false);
let trackLeft = 0;
let trackWidth = 0;
let touchSequence = 0;
let latestClientX: number | undefined;

const percent = computed(() => {
  const span = Math.max(1, props.max - props.min);
  const clamped = Math.min(props.max, Math.max(props.min, props.modelValue));
  return ((clamped - props.min) / span) * 100;
});

const showTooltip = computed(() => {
  if (props.tooltip === 'always') return true;
  if (props.tooltip === 'dragging') return dragging.value;
  return false;
});

const barStyle = computed(() => {
  const bg = props.activeColor ? `background-color: ${props.activeColor};` : '';
  return `width: ${percent.value}%; ${bg}`.trim();
});

const thumbStyle = computed(() => (props.activeColor ? `border-color: ${props.activeColor};` : ''));
const mergedStyle = computed(() => styleToString(props.customStyle));

function measureTrack(): Promise<void> {
  return new Promise((resolve) => {
    if (!instance?.proxy) {
      resolve();
      return;
    }
    uni
      .createSelectorQuery()
      .in(instance.proxy)
      .select('.m-slider__rail')
      .boundingClientRect((rect) => {
        const r = Array.isArray(rect) ? rect[0] : rect;
        if (r && typeof r.width === 'number' && r.width > 0 && typeof r.left === 'number') {
          trackLeft = r.left;
          trackWidth = r.width;
        }
        resolve();
      })
      .exec();
  });
}

function updateByClientX(clientX: number) {
  if (trackWidth <= 0 || props.disabled || !Number.isFinite(clientX)) return;
  const ratio = Math.min(1, Math.max(0, (clientX - trackLeft) / trackWidth));
  const raw = props.min + ratio * (props.max - props.min);
  const stepped =
    Math.round((raw - props.min) / (props.step > 0 ? props.step : 1)) * (props.step > 0 ? props.step : 1) + props.min;
  const next = Math.min(props.max, Math.max(props.min, Number(stepped.toFixed(4))));
  if (next !== props.modelValue) {
    emit('update:modelValue', next);
    emit('change', next);
  }
}

async function onTouchStart(event: unknown) {
  if (props.disabled) return;
  const sequence = ++touchSequence;
  dragging.value = true;
  trackWidth = 0;
  latestClientX = (event as { touches?: Array<{ clientX: number }> })?.touches?.[0]?.clientX;
  await measureTrack();
  if (!dragging.value || sequence !== touchSequence || latestClientX === undefined) return;
  updateByClientX(latestClientX);
}

function onTouchMove(event: unknown) {
  if (props.disabled || !dragging.value) return;
  latestClientX = (event as { touches?: Array<{ clientX: number }> })?.touches?.[0]?.clientX;
  if (latestClientX !== undefined) updateByClientX(latestClientX);
}

function onTouchEnd() {
  touchSequence += 1;
  dragging.value = false;
}

async function onTrackClick(event: unknown) {
  if (props.disabled) return;
  await measureTrack();
  const x = (event as { detail?: { x?: number } })?.detail?.x;
  if (typeof x === 'number') updateByClientX(x);
}
</script>

<style lang="scss">
.m-slider {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20rpx;
  width: 100%;
  padding: 20rpx 0;
  box-sizing: border-box;
  overflow: visible;

  &--tooltip-always {
    padding-top: 72rpx;
  }

  &--disabled {
    opacity: 0.45;
  }

  &__track-wrap {
    position: relative;
    flex: 1;
    height: 48rpx;
    display: flex;
    align-items: center;
  }

  &__rail {
    position: relative;
    width: 100%;
    height: 8rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-bg-color-component);
    overflow: hidden;
  }

  &__bar {
    height: 100%;
    border-radius: var(--m-radius-round);
    background-color: var(--m-primary-color);
  }

  &__thumb-wrap {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__thumb {
    width: 44rpx;
    height: 44rpx;
    border-radius: 50%;
    background-color: #fff;
    border: 4rpx solid var(--m-primary-color);
    box-shadow: 0 4rpx 12rpx rgb(0 0 0 / 16%);
    box-sizing: border-box;
  }

  &__tooltip {
    position: absolute;
    bottom: calc(100% + 18rpx);
    left: 50%;
    min-width: 60rpx;
    padding: 8rpx 16rpx;
    border-radius: 12rpx;
    background-color: #27272a;
    color: #fff;
    font-size: 24rpx;
    font-weight: 700;
    text-align: center;
    white-space: nowrap;
    box-shadow: 0 6rpx 16rpx rgb(0 0 0 / 18%);
    pointer-events: none;
    z-index: 10;
    opacity: 0;
    transform: translateX(-50%) translateY(6rpx) scale(0.92);
    transition:
      opacity 0.16s ease,
      transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);

    &--visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0) scale(1);
    }
  }

  &__tooltip-arrow {
    position: absolute;
    left: 50%;
    bottom: -8rpx;
    width: 0;
    height: 0;
    transform: translateX(-50%);
    border-left: 10rpx solid transparent;
    border-right: 10rpx solid transparent;
    border-top: 10rpx solid #27272a;
  }

  &__value {
    min-width: 56rpx;
    text-align: right;
    font-size: 26rpx;
    font-weight: 600;
    color: var(--m-text-color-secondary);
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
