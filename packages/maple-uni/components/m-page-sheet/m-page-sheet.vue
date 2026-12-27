<template>
  <!-- #ifdef MP-WEIXIN -->
  <page-container
    :show="show"
    :round="round"
    :overlay="overlay"
    position="bottom"
    @afterleave="onLeave"
    @clickoverlay="onOverlayClick"
  >
    <view :class="['m-page-sheet', `m-theme-${portalTheme.theme}`, customClass]" :style="hostStyle">
      <view v-if="showHandle" class="m-page-sheet__handle" />
      <view v-if="title" class="m-page-sheet__header">
        <text class="m-page-sheet__title">{{ title }}</text>
        <view class="m-page-sheet__close" @click="onClose">
          <m-icon name="x" size="34rpx" color="var(--m-text-color-secondary)" />
        </view>
      </view>
      <view class="m-page-sheet__body">
        <slot />
      </view>
    </view>
  </page-container>
  <!-- #endif -->

  <!-- #ifndef MP-WEIXIN -->
  <m-popup
    :show="show"
    placement="bottom"
    :round="round"
    :overlay="overlay"
    :show-handle="showHandle"
    @update:show="onVisibleChange"
  >
    <view :class="['m-page-sheet', customClass]">
      <view v-if="title" class="m-page-sheet__header">
        <text class="m-page-sheet__title">{{ title }}</text>
        <view class="m-page-sheet__close" @click="onClose">
          <m-icon name="x" size="34rpx" color="var(--m-text-color-secondary)" />
        </view>
      </view>
      <view class="m-page-sheet__body">
        <slot />
      </view>
    </view>
  </m-popup>
  <!-- #endif -->
</template>

<script lang="ts">
export default {
  name: 'MPageSheet',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { usePortalTheme } from '../../common/composables/usePortalTheme';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import MPopup from '../m-popup/m-popup.vue';

export interface MPageSheetProps {
  show?: boolean;
  title?: string;
  round?: boolean;
  overlay?: boolean;
  showHandle?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MPageSheetProps>(), {
  show: false,
  title: '',
  round: true,
  overlay: true,
  showHandle: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  close: [];
}>();

const portalTheme = usePortalTheme();

const hostStyle = computed(() => {
  const extra = styleToString(props.customStyle);
  return `${portalTheme.varsStyle} ${extra}`.trim();
});

function onVisibleChange(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('close');
}

function onLeave() {
  if (props.show) {
    emit('update:show', false);
    emit('close');
  }
}

function onOverlayClick() {
  emit('update:show', false);
  emit('close');
}

function onClose() {
  emit('update:show', false);
  emit('close');
}
</script>

<style lang="scss">
.m-page-sheet {
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  padding-bottom: env(safe-area-inset-bottom);

  &__handle {
    width: 72rpx;
    height: 8rpx;
    margin: 18rpx auto 8rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-border-level-2-color);
  }

  &__header {
    padding: 20rpx 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &__title {
    font-size: 32rpx;
    font-weight: 700;
  }

  &__close {
    padding: 8rpx;
  }

  &__body {
    padding: 28rpx 32rpx 36rpx;
  }
}
</style>
