<template>
  <view :class="['m-avatar-group', customClass]" :style="mergedStyle">
    <view v-for="(item, index) in visibleItems" :key="index" class="m-avatar-group__item" :style="getItemStyle(index)">
      <m-avatar :src="item.src" :text="item.text" :icon="item.icon" :size="size" custom-class="m-avatar-group__ring" />
    </view>
    <view v-if="overflowCount > 0" class="m-avatar-group__item" :style="getItemStyle(visibleItems.length)">
      <m-avatar
        :text="`+${overflowCount}`"
        :size="size"
        background="var(--m-primary-color-light)"
        color="var(--m-primary-color)"
        custom-class="m-avatar-group__ring"
      />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MAvatarGroup',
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
import MAvatar, { type MAvatarSize } from '../m-avatar/m-avatar.vue';

export type MAvatarCascading = 'left-up' | 'right-up';

export interface MAvatarGroupItem {
  src?: string;
  text?: string;
  icon?: string;
}

export interface MAvatarGroupProps {
  items?: MAvatarGroupItem[];
  max?: number;
  size?: MAvatarSize;
  offset?: number;
  cascading?: MAvatarCascading;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MAvatarGroupProps>(), {
  items: () => [],
  max: 4,
  size: 'medium',
  offset: 18,
  cascading: 'right-up',
  customClass: '',
  customStyle: '',
});

const visibleItems = computed(() => (props.max > 0 ? props.items.slice(0, props.max) : props.items));
const overflowCount = computed(() => Math.max(0, props.items.length - visibleItems.value.length));
const mergedStyle = computed(() => styleToString(props.customStyle));

function getItemStyle(index: number) {
  const total = visibleItems.value.length + (overflowCount.value > 0 ? 1 : 0);
  const zIndex = props.cascading === 'left-up' ? total - index : index + 1;
  return {
    marginLeft: index > 0 ? `-${props.offset}rpx` : '0',
    zIndex,
  };
}
</script>

<style lang="scss">
.m-avatar-group {
  display: inline-flex;
  align-items: center;

  &__item {
    position: relative;
    display: inline-flex;
  }

  &__ring {
    border: 4rpx solid var(--m-bg-color-container);
    box-sizing: border-box;
  }
}

:host {
  display: inline-flex;
}
</style>
