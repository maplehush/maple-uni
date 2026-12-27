<template>
  <view
    :class="[
      'm-side-bar-item',
      {
        'm-side-bar-item--active': active,
        'm-side-bar-item--prev': isPrevOfActive,
        'm-side-bar-item--next': isNextOfActive,
        'm-side-bar-item--disabled': disabled,
      },
      customClass,
    ]"
    :style="mergedStyle"
    @click="onClick"
  >
    <view v-if="active" class="m-side-bar-item__bar" />
    <m-badge :dot="dot" :count="badge">
      <text class="m-side-bar-item__label">{{ label }}</text>
    </m-badge>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSideBarItem',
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
import MBadge from '../m-badge/m-badge.vue';
import { M_SIDE_BAR_KEY, type MSideBarValue } from '../m-side-bar/types';

export interface MSideBarItemProps {
  value: MSideBarValue;
  label: string;
  badge?: string | number;
  dot?: boolean;
  disabled?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MSideBarItemProps>(), {
  badge: '',
  dot: false,
  disabled: false,
  customClass: '',
  customStyle: '',
});

const sideBar = inject(M_SIDE_BAR_KEY, null);

onMounted(() => {
  sideBar?.registerItem(props.value);
});

onBeforeUnmount(() => {
  sideBar?.unregisterItem(props.value);
});

const active = computed(() => sideBar?.modelValue.value === props.value);

const myIndex = computed(() => sideBar?.values.value.indexOf(props.value) ?? -1);
const activeIndex = computed(() => (sideBar ? sideBar.values.value.indexOf(sideBar.modelValue.value) : -1));

const isPrevOfActive = computed(() => activeIndex.value > 0 && myIndex.value === activeIndex.value - 1);
const isNextOfActive = computed(() => activeIndex.value >= 0 && myIndex.value === activeIndex.value + 1);
const mergedStyle = computed(() => styleToString(props.customStyle));

function onClick() {
  if (props.disabled || !sideBar) return;
  sideBar.selectValue(props.value);
}
</script>

<style lang="scss">
.m-side-bar-item {
  position: relative;
  padding: 30rpx 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
  background-color: var(--m-bg-color-secondarycontainer);

  &--active {
    background-color: var(--m-bg-color-container);
    color: var(--m-primary-color);
    font-weight: 700;
  }

  &--prev {
    border-bottom-right-radius: 18rpx;
  }

  &--next {
    border-top-right-radius: 18rpx;
  }

  &--disabled {
    color: var(--m-text-color-disabled);
  }

  &__bar {
    position: absolute;
    left: 0;
    top: 50%;
    width: 6rpx;
    height: 36rpx;
    transform: translateY(-50%);
    border-radius: 0 6rpx 6rpx 0;
    background-color: var(--m-primary-color);
  }
}
</style>
