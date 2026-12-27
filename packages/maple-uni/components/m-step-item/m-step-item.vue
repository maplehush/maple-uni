<template>
  <view
    :class="[
      'm-step-item',
      `m-step-item--${direction}`,
      `m-step-item--${theme}`,
      `m-step-item--${resolvedStatus}`,
      { 'm-step-item--clickable': clickable },
      customClass,
    ]"
    :style="mergedStyle"
    @click="onTap"
  >
    <view class="m-step-item__head">
      <view v-if="theme === 'dot'" class="m-step-item__dot" />
      <view v-else class="m-step-item__circle">
        <m-icon v-if="resolvedStatus === 'finish'" name="check" size="24rpx" color="currentColor" />
        <m-icon v-else-if="resolvedStatus === 'error'" name="x" size="24rpx" color="currentColor" />
        <text v-else class="m-step-item__num">{{ resolvedIndex + 1 }}</text>
      </view>
      <view class="m-step-item__line" />
    </view>

    <view class="m-step-item__body">
      <text v-if="title" class="m-step-item__title">{{ title }}</text>
      <text v-if="description" class="m-step-item__desc">{{ description }}</text>
      <slot />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MStepItem',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, inject, onBeforeUnmount, onMounted } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import { M_STEPS_KEY, type MStepStatus } from '../m-steps/types';

export interface MStepItemProps {
  index?: number;
  title?: string;
  description?: string;
  status?: MStepStatus;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MStepItemProps>(), {
  index: -1,
  title: '',
  description: '',
  status: undefined,
  customClass: '',
  customStyle: '',
});

const steps = inject(M_STEPS_KEY, null);
const uid = `step-${Math.random().toString(36).slice(2, 9)}`;

onMounted(() => {
  steps?.registerStep(uid);
});

onBeforeUnmount(() => {
  steps?.unregisterStep(uid);
});

const resolvedIndex = computed(() => {
  if (props.index >= 0) return props.index;
  const idx = steps?.getStepIndex(uid) ?? 0;
  return idx >= 0 ? idx : 0;
});

const direction = computed(() => steps?.direction.value || 'horizontal');
const theme = computed(() => steps?.theme.value || 'default');
const clickable = computed(() => Boolean(steps?.clickable.value));

const resolvedStatus = computed<MStepStatus>(() => {
  if (props.status) return props.status;
  const cur = steps?.current.value ?? 0;
  if (resolvedIndex.value < cur) return 'finish';
  if (resolvedIndex.value === cur) return steps?.status.value || 'process';
  return 'wait';
});

const mergedStyle = computed(() => styleToString(props.customStyle));

function onTap() {
  if (clickable.value) {
    steps?.onStepClick(resolvedIndex.value);
  }
}
</script>

<style lang="scss">
.m-step-item {
  position: relative;
  display: flex;

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6rpx;
  }

  &__title {
    font-size: 26rpx;
    font-weight: 600;
    color: var(--m-text-color-primary);
    line-height: 1.35;
  }

  &--horizontal {
    flex: 1;
    flex-direction: column;
    align-items: center;
    text-align: center;

    .m-step-item__head {
      position: relative;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 44rpx;
    }

    .m-step-item__line {
      position: absolute;
      top: 50%;
      left: calc(50% + 28rpx);
      right: calc(-50% + 28rpx);
      height: 3rpx;
      transform: translateY(-50%);
      background-color: var(--m-border-level-1-color);
    }

    .m-step-item__body {
      margin-top: 12rpx;
      padding: 0 8rpx;
    }
  }

  /* 垂直模式：步距统一收归 padding-bottom，连线绝对定位对称锚定 */
  &--vertical {
    position: relative;
    flex-direction: row;
    align-items: flex-start;
    gap: 20rpx;
    padding-bottom: 44rpx;

    .m-step-item__head {
      width: 44rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 44rpx;
      flex-shrink: 0;
    }

    /* 圆圈高 44rpx：上留白 8rpx（top: 52rpx），下留白 8rpx（bottom: 8rpx），上下绝对对称 */
    .m-step-item__line {
      position: absolute;
      left: 22rpx;
      top: 52rpx;
      bottom: 8rpx;
      width: 3rpx;
      transform: translateX(-50%);
      background-color: var(--m-border-level-1-color);
    }

    /* dot 形态（18rpx 圆点在 44rpx 盒内居中，距顶 13rpx、底边 31rpx）：对称留白 8rpx */
  }

  &__circle {
    position: relative;
    z-index: 1;
    width: 44rpx;
    height: 44rpx;
    border-radius: 50%;
    border: 2rpx solid var(--m-border-level-2-color);
    background-color: var(--m-bg-color-container);
    color: var(--m-text-color-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22rpx;
    font-weight: 700;
    box-sizing: border-box;
  }

  &__dot {
    position: relative;
    z-index: 1;
    width: 18rpx;
    height: 18rpx;
    border-radius: 50%;
    background-color: var(--m-border-level-2-color);
  }

  &--finish {
    .m-step-item__circle {
      border-color: var(--m-primary-color);
      color: var(--m-primary-color);
      background-color: var(--m-primary-color-light);
    }

    .m-step-item__dot,
    .m-step-item__line {
      background-color: var(--m-primary-color);
    }
  }

  &--process {
    .m-step-item__circle,
    .m-step-item__dot {
      border-color: var(--m-primary-color);
      background-color: var(--m-primary-color);
      color: #fff;
    }

    .m-step-item__dot {
      box-shadow: 0 0 0 6rpx rgb(var(--m-primary-rgb) / 20%);
    }

    .m-step-item__title {
      color: var(--m-primary-color);
    }
  }

  &--error {
    .m-step-item__circle,
    .m-step-item__dot {
      border-color: var(--m-danger-color);
      background-color: var(--m-danger-color);
      color: #fff;
    }

    .m-step-item__title {
      color: var(--m-danger-color);
    }
  }

  &__desc {
    font-size: 22rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.4;
  }

  &--horizontal.m-step-item--dot .m-step-item__line {
    left: calc(50% + 14rpx);
    right: calc(-50% + 14rpx);
  }

  &--vertical.m-step-item--dot .m-step-item__line {
    top: 39rpx;
    bottom: 21rpx;
  }

  &--horizontal:last-child .m-step-item__line {
    display: none;
  }

  &--vertical:last-child {
    padding-bottom: 0;

    .m-step-item__line {
      display: none;
    }
  }
}
</style>
