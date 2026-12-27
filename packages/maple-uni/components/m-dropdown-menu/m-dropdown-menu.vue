<template>
  <view
    :class="[
      'm-dropdown-menu',
      `m-dropdown-menu--${direction}`,
      { 'm-dropdown-menu--open': Boolean(activeId) },
      customClass,
    ]"
    :style="mergedStyle"
  >
    <view class="m-dropdown-menu__bar">
      <view
        v-for="item in items"
        :key="item.id"
        :class="[
          'm-dropdown-menu__trigger',
          {
            'm-dropdown-menu__trigger--active': activeId === item.id,
            'm-dropdown-menu__trigger--disabled': item.disabled,
          },
        ]"
        @click="onToggle(item)"
      >
        <text class="m-dropdown-menu__title">{{ item.title }}</text>
        <view :class="['m-dropdown-menu__arrow', { 'm-dropdown-menu__arrow--open': activeId === item.id }]">
          <m-icon name="chevron-down" size="28rpx" color="currentColor" />
        </view>
      </view>
    </view>

    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MDropdownMenu',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, getCurrentInstance, provide, ref } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import { M_DROPDOWN_KEY, type MDropdownBarRect, type MDropdownDirection, type MDropdownItemMeta } from './types';

export interface MDropdownMenuProps {
  direction?: MDropdownDirection;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MDropdownMenuProps>(), {
  direction: 'down',
  customClass: '',
  customStyle: '',
});

const instance = getCurrentInstance();
const items = ref<MDropdownItemMeta[]>([]);
const activeId = ref('');
const barRect = ref<MDropdownBarRect>({ top: 0, bottom: 0, windowHeight: 667 });

function registerItem(meta: MDropdownItemMeta) {
  if (!items.value.some((i) => i.id === meta.id)) {
    items.value.push(meta);
  }
}

function updateItem(meta: MDropdownItemMeta) {
  const idx = items.value.findIndex((i) => i.id === meta.id);
  if (idx > -1) {
    items.value[idx] = meta;
  }
}

function unregisterItem(id: string) {
  items.value = items.value.filter((i) => i.id !== id);
  if (activeId.value === id) activeId.value = '';
}

function measureBar(): Promise<MDropdownBarRect> {
  return new Promise((resolve) => {
    let windowHeight = 667;
    try {
      const win = typeof uni.getWindowInfo === 'function' ? uni.getWindowInfo() : null;
      if (win?.windowHeight) windowHeight = win.windowHeight;
    } catch {
      // 保留兜底
    }

    if (!instance?.proxy) {
      resolve({ top: 0, bottom: 0, windowHeight });
      return;
    }

    uni
      .createSelectorQuery()
      .in(instance.proxy)
      .select('.m-dropdown-menu__bar')
      .boundingClientRect((rect) => {
        const r = Array.isArray(rect) ? rect[0] : rect;
        resolve({
          top: Math.max(0, Math.round(r?.top ?? 0)),
          bottom: Math.max(0, Math.round(r?.bottom ?? 0)),
          windowHeight,
        });
      })
      .exec();
  });
}

async function onToggle(item: MDropdownItemMeta) {
  if (item.disabled) return;
  if (activeId.value === item.id) {
    activeId.value = '';
    return;
  }
  barRect.value = await measureBar();
  activeId.value = item.id;
}

function closeAll() {
  activeId.value = '';
}

provide(M_DROPDOWN_KEY, {
  activeId: computed(() => activeId.value),
  direction: computed(() => props.direction),
  barRect: computed(() => barRect.value),
  registerItem,
  updateItem,
  unregisterItem,
  closeAll,
});

defineExpose({ closeAll });
const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-dropdown-menu {
  position: relative;
  width: 100%;
  z-index: 1;

  &--open {
    z-index: 901;
  }

  &__bar {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    height: 88rpx;
    background-color: var(--m-bg-color-container);
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &--up &__bar {
    border-bottom: none;
    border-top: 1rpx solid var(--m-border-level-1-color);
  }

  &__trigger {
    flex: 1;
    min-width: 0;
    height: 100%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    font-size: 28rpx;
    font-weight: 500;
    color: var(--m-text-color-primary);

    &--active {
      color: var(--m-primary-color);
      font-weight: 600;
    }

    &--disabled {
      color: var(--m-text-color-disabled);
    }
  }

  &__arrow {
    display: inline-flex;
    transition: transform var(--m-duration-fast, 160ms) ease;

    &--open {
      transform: rotate(180deg);
    }
  }
}
</style>
