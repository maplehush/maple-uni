<template>
  <view :class="['m-scroll-list', customClass]" :style="mergedStyle">
    <scroll-view
      class="m-scroll-list__view"
      :style="scrollStyle"
      :scroll-x="direction === 'horizontal'"
      :scroll-y="direction === 'vertical'"
      :show-scrollbar="false"
      :enhanced="true"
      :enable-back-to-top="direction === 'vertical'"
      @scroll="onScroll"
    >
      <view :class="['m-scroll-list__inner', { 'm-scroll-list__inner--horizontal': direction === 'horizontal' }]">
        <slot />
      </view>
    </scroll-view>

    <view v-if="direction === 'horizontal' && indicator" class="m-scroll-list__indicator">
      <view class="m-scroll-list__track">
        <view class="m-scroll-list__bar" :style="{ left: `${indicatorLeft}%` }" />
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MScrollList',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';

export interface MScrollListProps {
  direction?: 'vertical' | 'horizontal';
  height?: string | number;
  indicator?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MScrollListProps>(), {
  direction: 'vertical',
  height: '360rpx',
  indicator: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  scroll: [event: unknown];
}>();

const indicatorLeft = ref(0);

const mergedStyle = computed(() => styleToString(props.customStyle));
const scrollStyle = computed(() =>
  props.direction === 'vertical' ? `height: ${addUnit(props.height) || '360rpx'};` : ''
);

function onScroll(event: unknown) {
  emit('scroll', event);
  if (props.direction !== 'horizontal' || !props.indicator) return;
  const detail = (event as { detail?: { scrollLeft?: number; scrollWidth?: number } })?.detail;
  if (!detail || !detail.scrollWidth) return;
  const ratio = Math.min(1, Math.max(0, (detail.scrollLeft || 0) / Math.max(1, detail.scrollWidth - 320)));
  indicatorLeft.value = Math.round(ratio * 60);
}
</script>

<style lang="scss">
.m-scroll-list {
  width: 100%;

  &__view {
    width: 100%;
  }

  &__inner--horizontal {
    display: inline-flex;
    align-items: stretch;
    gap: 20rpx;
  }

  &__indicator {
    margin-top: 20rpx;
    display: flex;
    justify-content: center;
  }

  &__track {
    position: relative;
    width: 88rpx;
    height: 8rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-bg-color-secondarycontainer);
    overflow: hidden;
  }

  &__bar {
    position: absolute;
    top: 0;
    width: 40%;
    height: 100%;
    border-radius: var(--m-radius-round);
    background-color: var(--m-primary-color);
    transition: left 0.08s linear;
  }
}
</style>
