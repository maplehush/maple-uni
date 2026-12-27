<template>
  <view :class="['m-empty', customClass]" :style="mergedStyle">
    <view class="m-empty__icon-wrap">
      <m-icon :name="resolvedIcon" size="72rpx" color="var(--m-text-color-placeholder)" />
    </view>
    <text class="m-empty__desc">{{ description }}</text>
    <view v-if="$slots.default" class="m-empty__action">
      <slot />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MEmpty',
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
import MIcon from '../m-icon/m-icon.vue';

export type MEmptyPreset = 'default' | 'search' | 'network';

export interface MEmptyProps {
  preset?: MEmptyPreset;
  icon?: string;
  description?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const PRESET_ICON: Record<MEmptyPreset, string> = {
  default: 'inbox',
  search: 'search',
  network: 'wifi-off',
};

const props = withDefaults(defineProps<MEmptyProps>(), {
  preset: 'default',
  icon: '',
  description: '暂无相关数据',
  customClass: '',
  customStyle: '',
});

const resolvedIcon = computed(() => props.icon || PRESET_ICON[props.preset]);
const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-empty {
  width: 100%;
  padding: 64rpx 32rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  &__icon-wrap {
    width: 132rpx;
    height: 132rpx;
    border-radius: 50%;
    background-color: var(--m-bg-color-secondarycontainer);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__desc {
    margin-top: 24rpx;
    font-size: 26rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.5;
  }

  &__action {
    margin-top: 28rpx;
  }
}
</style>
