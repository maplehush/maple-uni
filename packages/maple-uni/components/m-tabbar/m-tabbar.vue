<template>
  <view class="m-tabbar-wrap">
    <view
      v-if="fixed && placeholder"
      :class="['m-tabbar__placeholder', { 'm-tabbar__placeholder--floating': variant === 'floating' }]"
    />

    <view
      :class="[
        'm-tabbar',
        `m-tabbar--${variant}`,
        {
          'm-tabbar--fixed': fixed,
          'm-tabbar--bordered': bordered && variant !== 'floating',
          'm-tabbar--safe': safeAreaInsetBottom && variant !== 'floating',
        },
        customClass,
      ]"
      :style="mergedStyle"
    >
      <template v-if="items.length > 0">
        <view
          v-for="item in items"
          :key="item.value"
          :class="[
            'm-tabbar__item',
            {
              'm-tabbar__item--active': item.value === modelValue,
              'm-tabbar__item--disabled': item.disabled,
            },
          ]"
          :style="{ color: getItemColor(item) }"
          @click="onItemTap(item)"
        >
          <m-badge :dot="item.dot" :count="item.badge">
            <m-icon :name="item.icon" size="40rpx" color="currentColor" />
          </m-badge>
          <text class="m-tabbar__label">{{ item.label }}</text>
        </view>
      </template>
      <slot v-else />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MTabbar',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, provide } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MBadge from '../m-badge/m-badge.vue';
import MIcon from '../m-icon/m-icon.vue';
import { M_TABBAR_KEY, type MTabbarItem, type MTabbarProps, type MTabbarValue } from './types';

const props = withDefaults(defineProps<MTabbarProps>(), {
  modelValue: '',
  items: () => [],
  variant: 'default',
  activeColor: '',
  inactiveColor: '',
  fixed: true,
  placeholder: true,
  safeAreaInsetBottom: true,
  bordered: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: MTabbarValue];
  change: [payload: { value: MTabbarValue; item?: MTabbarItem }];
  reclick: [payload: { value: MTabbarValue; item?: MTabbarItem }];
}>();

const mergedStyle = computed(() => styleToString(props.customStyle));

function getItemColor(item: MTabbarItem): string | undefined {
  if (item.disabled) return undefined;
  if (item.value === props.modelValue) return props.activeColor || undefined;
  return props.inactiveColor || undefined;
}

function selectValue(value: MTabbarValue, item?: MTabbarItem) {
  if (item?.disabled) return;
  if (value === props.modelValue) {
    emit('reclick', { value, item });
    return;
  }
  emit('update:modelValue', value);
  emit('change', { value, item });
}

function onItemTap(item: MTabbarItem) {
  if (item.disabled) return;
  selectValue(item.value, item);
}

provide(M_TABBAR_KEY, {
  modelValue: computed(() => props.modelValue),
  activeColor: computed(() => props.activeColor),
  inactiveColor: computed(() => props.inactiveColor),
  selectValue,
});
</script>

<style lang="scss">
.m-tabbar {
  display: flex;
  align-items: center;
  width: 100%;
  height: 104rpx;
  background-color: var(--m-bg-color-container);
  box-sizing: content-box;
  z-index: 90;

  &--glass {
    background-color: rgb(255 255 255 / 82%);
    backdrop-filter: blur(18px);
  }

  &--floating {
    width: auto;
    height: 104rpx;
    padding: 0 12rpx;
    border-radius: var(--m-radius-round);
    box-shadow: 0 12rpx 36rpx rgb(0 0 0 / 12%);
    border: 1rpx solid var(--m-border-level-1-color);
    box-sizing: border-box;
  }

  &--fixed {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;

    &.m-tabbar--floating {
      left: 32rpx;
      right: 32rpx;
      bottom: calc(20rpx + env(safe-area-inset-bottom));
    }
  }

  &--bordered {
    border-top: 1rpx solid var(--m-border-level-1-color);
  }

  &--safe {
    padding-bottom: env(safe-area-inset-bottom);
  }

  &__placeholder {
    height: calc(104rpx + env(safe-area-inset-bottom));

    &--floating {
      height: calc(140rpx + env(safe-area-inset-bottom));
    }
  }

  &__item {
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6rpx;
    color: var(--m-text-color-secondary);

    &--active {
      color: var(--m-primary-color);
      font-weight: 600;
    }

    &--disabled {
      color: var(--m-text-color-disabled);
      opacity: 0.55;
    }
  }

  &__label {
    font-size: 20rpx;
    line-height: 1.2;
  }
}

.m-theme-dark .m-tabbar--glass {
  background-color: rgb(24 26 32 / 84%);
}
</style>
