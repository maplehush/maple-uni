<template>
  <view :class="['m-tabs', `m-tabs--${variant}`, { 'm-tabs--bordered': bordered }, customClass]" :style="mergedStyle">
    <scroll-view
      class="m-tabs__scroll"
      :scroll-x="scrollable"
      :scroll-left="scrollLeft"
      :scroll-with-animation="true"
      :show-scrollbar="false"
      :enhanced="true"
    >
      <view :class="['m-tabs__nav', { 'm-tabs__nav--scrollable': scrollable }]">
        <view
          v-for="(item, idx) in options"
          :key="item.value"
          :class="[
            'm-tabs__item',
            `m-tabs__item--${idx}`,
            {
              'm-tabs__item--active': item.value === modelValue,
              'm-tabs__item--disabled': item.disabled,
            },
          ]"
          @click="onSelect(item)"
        >
          <view class="m-tabs__label-wrap">
            <text class="m-tabs__label">{{ item.label }}</text>
            <view v-if="item.dot" class="m-tabs__dot" />
            <text v-else-if="item.badge !== undefined && item.badge !== ''" class="m-tabs__badge">
              {{ item.badge }}
            </text>
          </view>
        </view>

        <view v-if="variant === 'line' && barReady" class="m-tabs__bar" :style="barStyle" />
      </view>
    </scroll-view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MTabs',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, getCurrentInstance, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { styleToString } from '../../common/utils/unit';
import type { MTabOption, MTabsProps, MTabValue } from './types';

const props = withDefaults(defineProps<MTabsProps>(), {
  modelValue: '',
  options: () => [],
  variant: 'line',
  scrollable: false,
  bordered: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: MTabValue];
  change: [payload: { value: MTabValue; option: MTabOption }];
}>();

const instance = getCurrentInstance();
const scrollLeft = ref(0);
const barLeft = ref(0);
const barWidth = ref(22);
const barReady = ref(false);
let measureSeq = 0;
let unmounted = false;

const activeIndex = computed(() => props.options.findIndex((o) => o.value === props.modelValue));
const mergedStyle = computed(() => styleToString(props.customStyle));
const barStyle = computed(() => `width: ${barWidth.value}px; transform: translate3d(${barLeft.value}px, 0, 0);`);

function updateIndicator() {
  const idx = activeIndex.value;
  if (idx < 0 || !instance || unmounted) {
    barReady.value = false;
    return;
  }

  const seq = ++measureSeq;
  nextTick(() => {
    if (unmounted || seq !== measureSeq) return;
    const query = uni.createSelectorQuery().in(instance.proxy);
    query.select('.m-tabs__scroll').boundingClientRect();
    query.select('.m-tabs__nav').boundingClientRect();
    query.selectAll('.m-tabs__item').boundingClientRect();
    query.exec((res) => {
      if (unmounted || seq !== measureSeq || !Array.isArray(res)) return;
      const scrollRect = res[0] as { left: number; width: number } | null;
      const navRect = res[1] as { left: number } | null;
      const itemRects = (res[2] || []) as Array<{ left: number; width: number }>;
      const target = itemRects[idx];
      if (!scrollRect || !navRect || !target) return;

      const offsetInNav = target.left - navRect.left;
      const resolvedW = Math.min(28, Math.max(18, Math.round(target.width * 0.36)));
      barWidth.value = resolvedW;
      barLeft.value = Math.round(offsetInNav + (target.width - resolvedW) / 2);
      barReady.value = true;

      if (props.scrollable) {
        scrollLeft.value = Math.max(0, Math.round(offsetInNav - (scrollRect.width - target.width) / 2));
      }
    });
  });
}

onMounted(updateIndicator);

watch(
  () => [props.modelValue, props.options, props.variant, props.scrollable],
  () => {
    updateIndicator();
  },
  { deep: true }
);

onBeforeUnmount(() => {
  unmounted = true;
  measureSeq += 1;
});

function onSelect(item: MTabOption) {
  if (item.disabled || item.value === props.modelValue) return;
  emit('update:modelValue', item.value);
  emit('change', { value: item.value, option: item });
}
</script>

<style lang="scss">
.m-tabs {
  width: 100%;
  background-color: var(--m-bg-color-container);
  box-sizing: border-box;

  &--bordered {
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &__scroll {
    width: 100%;
    white-space: nowrap;
  }

  &__nav {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;

    &--scrollable {
      width: max-content;
      padding: 0 16rpx;
      box-sizing: border-box;
    }
  }

  &__item {
    position: relative;
    flex: 1;
    min-width: 0;
    height: 84rpx;
    padding: 0 24rpx;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--m-text-color-secondary);
    font-size: var(--m-font-size-base, 28rpx);
    font-weight: 500;
    transition: color var(--m-duration-fast, 160ms) ease;

    &--active {
      color: var(--m-primary-color);
      font-weight: 700;
    }

    &--disabled {
      color: var(--m-text-color-disabled);
    }
  }

  &__nav--scrollable &__item {
    flex: none;
  }

  &__label-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6rpx;
  }

  &__dot {
    width: 12rpx;
    height: 12rpx;
    border-radius: 50%;
    background-color: var(--m-danger-color);
  }

  &__badge {
    padding: 2rpx 10rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-danger-color);
    color: #fff;
    font-size: 18rpx;
    font-weight: 600;
    line-height: 1.2;
  }

  &__bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 6rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-primary-color);
    transition:
      transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
      width 0.24s ease;
  }

  &--pill {
    background-color: transparent;
    border-bottom: none;

    .m-tabs__nav {
      gap: 14rpx;
    }

    .m-tabs__item {
      height: 62rpx;
      padding: 0 28rpx;
      border-radius: var(--m-radius-round);
      background-color: var(--m-bg-color-secondarycontainer);
      font-size: 26rpx;

      &--active {
        background-color: var(--m-primary-color);
        color: #fff;
      }
    }
  }
}
</style>
