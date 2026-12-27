<template>
  <view
    :class="[
      'm-collapse-item',
      { 'm-collapse-item--expanded': expanded, 'm-collapse-item--disabled': disabled },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <view class="m-collapse-item__header" hover-class="m-collapse-item__header--hover" @click="onToggle">
      <text class="m-collapse-item__title">{{ title }}</text>
      <view class="m-collapse-item__right">
        <text v-if="value" class="m-collapse-item__value">{{ value }}</text>
        <view :class="['m-collapse-item__arrow', { 'm-collapse-item__arrow--open': expanded }]">
          <m-icon name="chevron-down" size="30rpx" color="var(--m-text-color-secondary)" />
        </view>
      </view>
    </view>

    <view class="m-collapse-item__wrapper" :style="wrapperStyle">
      <view class="m-collapse-item__body">
        <slot />
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCollapseItem',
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
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { styleToString } from '../../common/utils/unit';
import { M_COLLAPSE_KEY } from '../m-collapse/types';
import MIcon from '../m-icon/m-icon.vue';

export interface MCollapseItemProps {
  name: string | number;
  title?: string;
  value?: string;
  disabled?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCollapseItemProps>(), {
  title: '',
  value: '',
  disabled: false,
  customClass: '',
  customStyle: '',
});

const instance = getCurrentInstance();
const collapse = inject(M_COLLAPSE_KEY, null);
const expanded = computed(() => (collapse ? collapse.activeNames.value.includes(props.name) : false));
const bodyHeight = ref<string>(expanded.value ? 'auto' : '0px');
const mergedStyle = computed(() => styleToString(props.customStyle));

function measureHeight(): Promise<number> {
  return new Promise((resolve) => {
    if (!instance?.proxy) {
      resolve(0);
      return;
    }
    uni
      .createSelectorQuery()
      .in(instance.proxy)
      .select('.m-collapse-item__body')
      .boundingClientRect((rect) => {
        const r = Array.isArray(rect) ? rect[0] : rect;
        resolve(Math.ceil(r?.height ?? 0));
      })
      .exec();
  });
}

let measureSequence = 0;

async function syncHeight(isOpen: boolean) {
  const sequence = ++measureSequence;
  await nextTick();
  const h = await measureHeight();
  if (sequence !== measureSequence) return;
  bodyHeight.value = `${h}px`;
  if (!isOpen) {
    await nextTick();
    if (sequence === measureSequence) bodyHeight.value = '0px';
  }
}

watch(expanded, syncHeight);
onMounted(() => {
  if (expanded.value) void syncHeight(true);
});
onBeforeUnmount(() => {
  measureSequence += 1;
});

const wrapperStyle = computed(() => `height: ${bodyHeight.value};`);

function onToggle() {
  if (props.disabled || !collapse) return;
  collapse.toggleItem(props.name);
}
</script>

<style lang="scss">
.m-collapse-item {
  border-bottom: 1rpx solid var(--m-border-level-1-color);

  &:last-child {
    border-bottom: none;
  }

  &__header {
    padding: 30rpx 28rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16rpx;

    &--hover {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }

  &__title {
    font-size: 30rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__right {
    display: inline-flex;
    align-items: center;
    gap: 10rpx;
  }

  &__value {
    font-size: 26rpx;
    color: var(--m-text-color-secondary);
  }

  &__arrow {
    display: inline-flex;
    transition: transform 0.24s ease;

    &--open {
      transform: rotate(180deg);
    }
  }

  &__wrapper {
    overflow: hidden;
    transition: height 0.26s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &__body {
    padding: 0 28rpx 28rpx;
    font-size: 26rpx;
    line-height: 1.6;
    color: var(--m-text-color-secondary);
  }

  &--disabled {
    .m-collapse-item__title,
    .m-collapse-item__value,
    .m-collapse-item__arrow {
      color: var(--m-text-color-disabled);
      opacity: 0.6;
    }
  }
}

:host {
  display: block;
}
</style>
