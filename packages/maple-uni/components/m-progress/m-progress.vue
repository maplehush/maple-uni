<template>
  <!-- 线形进度条 -->
  <view v-if="type === 'line'" :class="['m-progress', customClass]" :style="mergedStyle">
    <view class="m-progress__track" :style="{ height: resolvedStroke }">
      <view :class="['m-progress__bar', `m-progress__bar--${status}`]" :style="barStyle" />
    </view>
    <text v-if="showText" class="m-progress__text">{{ clampedPercent }}%</text>
  </view>

  <!-- 环形进度条（纯 CSS 双半圆平滑旋转） -->
  <view v-else :class="['m-progress-circle', customClass]" :style="circleWrapStyle">
    <view class="m-progress-circle__track" :style="{ borderWidth: resolvedStroke }" />

    <view class="m-progress-circle__half m-progress-circle__half--right">
      <view :class="['m-progress-circle__arc', `m-progress-circle__arc--${status}`]" :style="rightArcStyle" />
    </view>

    <view class="m-progress-circle__half m-progress-circle__half--left">
      <view :class="['m-progress-circle__arc', `m-progress-circle__arc--${status}`]" :style="leftArcStyle" />
    </view>

    <view v-if="showText || $slots.default" class="m-progress-circle__label">
      <slot>
        <text class="m-progress-circle__num">{{ clampedPercent }}%</text>
      </slot>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MProgress',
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

export type MProgressType = 'line' | 'circle';
export type MProgressStatus = 'normal' | 'success' | 'warning' | 'danger';

export interface MProgressProps {
  percentage?: number;
  type?: MProgressType;
  status?: MProgressStatus;
  size?: string | number;
  strokeWidth?: string | number;
  color?: string;
  showText?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MProgressProps>(), {
  percentage: 0,
  type: 'line',
  status: 'normal',
  size: '180rpx',
  strokeWidth: '14rpx',
  color: '',
  showText: true,
  customClass: '',
  customStyle: '',
});

const clampedPercent = computed(() => Math.min(100, Math.max(0, Math.round(props.percentage))));
const resolvedStroke = computed(() => addUnit(props.strokeWidth) || '14rpx');
const mergedStyle = computed(() => styleToString(props.customStyle));

const barStyle = computed(() => {
  const parts = [`width: ${clampedPercent.value}%;`];
  if (props.color) parts.push(`background-color: ${props.color};`);
  return parts.join(' ');
});

const circleWrapStyle = computed(() => {
  const s = addUnit(props.size) || '180rpx';
  const extra = styleToString(props.customStyle);
  return `width: ${s}; height: ${s}; ${extra}`.trim();
});

const rightDeg = computed(() => {
  const p = Math.min(50, clampedPercent.value);
  return -135 + (p / 50) * 180;
});

const leftDeg = computed(() => {
  const p = Math.max(0, clampedPercent.value - 50);
  return -135 + (p / 50) * 180;
});

const arcMotion = ref({ rightDuration: 0, rightDelay: 0, leftDuration: 0, leftDelay: 0 });
watch(clampedPercent, (next, previous) => {
  const rightDistance = Math.abs(Math.min(50, next) - Math.min(50, previous));
  const leftDistance = Math.abs(Math.max(0, next - 50) - Math.max(0, previous - 50));
  const distance = rightDistance + leftDistance;
  const rightDuration = distance ? (rightDistance / distance) * 260 : 0;
  const leftDuration = distance ? (leftDistance / distance) * 260 : 0;
  arcMotion.value = {
    rightDuration,
    leftDuration,
    rightDelay: next < previous ? leftDuration : 0,
    leftDelay: next > previous ? rightDuration : 0,
  };
});

const rightArcStyle = computed(() => {
  const color = props.color ? `border-top-color: ${props.color}; border-right-color: ${props.color};` : '';
  return `border-width: ${resolvedStroke.value}; transform: rotate(${rightDeg.value}deg); transition-duration: ${arcMotion.value.rightDuration}ms; transition-delay: ${arcMotion.value.rightDelay}ms; ${color}`.trim();
});

const leftArcStyle = computed(() => {
  const color = props.color ? `border-bottom-color: ${props.color}; border-left-color: ${props.color};` : '';
  return `border-width: ${resolvedStroke.value}; transform: rotate(${leftDeg.value}deg); transition-duration: ${arcMotion.value.leftDuration}ms; transition-delay: ${arcMotion.value.leftDelay}ms; ${color}`.trim();
});
</script>

<style lang="scss">
.m-progress {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16rpx;

  &__track {
    flex: 1;
    border-radius: var(--m-radius-round);
    background-color: var(--m-bg-color-secondarycontainer);
    overflow: hidden;
  }

  &__bar {
    height: 100%;
    border-radius: var(--m-radius-round);
    transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1);

    &--normal {
      background-color: var(--m-primary-color);
    }

    &--success {
      background-color: var(--m-success-color);
    }

    &--warning {
      background-color: var(--m-warning-color);
    }

    &--danger {
      background-color: var(--m-danger-color);
    }
  }

  &__text {
    min-width: 72rpx;
    text-align: right;
    font-size: 24rpx;
    font-weight: 600;
    color: var(--m-text-color-secondary);
    font-variant-numeric: tabular-nums;
  }
}

.m-progress-circle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &__track {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border-style: solid;
    border-color: var(--m-bg-color-secondarycontainer);
    box-sizing: border-box;
  }

  &__half {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    overflow: hidden;

    &--right {
      right: 0;
    }

    &--left {
      left: 0;
    }
  }

  &__arc {
    position: absolute;
    top: 0;
    width: 200%;
    height: 100%;
    border-radius: 50%;
    border-style: solid;
    border-color: transparent;
    box-sizing: border-box;
    transition: transform 0.26s linear;

    &--normal {
      color: var(--m-primary-color);
    }

    &--success {
      color: var(--m-success-color);
    }

    &--warning {
      color: var(--m-warning-color);
    }

    &--danger {
      color: var(--m-danger-color);
    }
  }

  &__half--right &__arc {
    right: 0;
    border-top-color: currentcolor;
    border-right-color: currentcolor;
  }

  &__half--left &__arc {
    left: 0;
    border-bottom-color: currentcolor;
    border-left-color: currentcolor;
  }

  &__label {
    position: relative;
    z-index: 2;
  }

  &__num {
    font-size: 28rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
    font-variant-numeric: tabular-nums;
  }
}

:host {
  display: block;
}
</style>
