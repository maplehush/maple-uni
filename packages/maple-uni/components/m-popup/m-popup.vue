<template>
  <root-portal v-if="portalMounted" :enable="true">
    <view :class="['m-popup-host', `m-theme-${portalTheme.theme}`]" :style="hostStyle">
      <m-transition
        v-if="overlay"
        :show="innerShow"
        name="fade"
        :duration="duration"
        :custom-class="overlayBlur ? 'm-popup__overlay m-popup__overlay--blur' : 'm-popup__overlay'"
        @click="onOverlayTap"
      />

      <view :class="['m-popup__container', `m-popup__container--${placement}`]" @touchmove.stop.prevent="noop">
        <m-transition
          :show="innerShow"
          :name="transitionName"
          :duration="duration"
          :custom-class="`m-popup__shell m-popup__shell--${placement}`"
          @after-leave="onAfterLeave"
        >
          <view
            :class="[
              'm-popup__content',
              `m-popup__content--${placement}`,
              {
                'm-popup__content--round': round && !transparent,
                'm-popup__content--transparent': transparent,
              },
              customClass,
            ]"
            :style="contentStyle"
            @click.stop
          >
            <view v-if="showHandle && placement === 'bottom' && !transparent" class="m-popup__handle" />

            <view
              v-if="closable && closeBtnPosition === 'top-right'"
              class="m-popup__close-top"
              hover-class="m-popup__close--hover"
              @click.stop="onClose"
            >
              <slot name="close">
                <m-icon name="x" size="34rpx" color="var(--m-text-color-secondary)" />
              </slot>
            </view>

            <slot />
          </view>

          <!-- 居中弹层外置底部圆形关闭钮（不被内容圆角裁切） -->
          <view
            v-if="closable && closeBtnPosition === 'bottom-center'"
            class="m-popup__close-bottom"
            hover-class="m-popup__close--hover"
            @click.stop="onClose"
          >
            <slot name="close">
              <m-icon name="x" size="34rpx" color="#ffffff" />
            </slot>
          </view>
        </m-transition>
      </view>
    </view>
  </root-portal>
</template>

<script lang="ts">
export default {
  name: 'MPopup',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { usePortalTheme } from '../../common/composables/usePortalTheme';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import MTransition from '../m-transition/m-transition.vue';
import type { MTransitionName } from '../m-transition/types';
import type { MPopupProps } from './types';

const TRANSITION_MAP: Record<NonNullable<MPopupProps['placement']>, MTransitionName> = {
  top: 'slide-down',
  bottom: 'slide-up',
  left: 'slide-left',
  right: 'slide-right',
  center: 'zoom',
};

const props = withDefaults(defineProps<MPopupProps>(), {
  show: false,
  placement: 'bottom',
  overlay: true,
  overlayBlur: false,
  closeOnOverlayClick: true,
  round: true,
  transparent: false,
  showHandle: false,
  closable: false,
  closeBtnPosition: 'top-right',
  zIndex: 1000,
  duration: 240,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  close: [];
}>();

const portalTheme = usePortalTheme();
const portalMounted = ref(props.show);
const innerShow = ref(props.show);

watch(
  () => props.show,
  (val) => {
    if (val) {
      portalMounted.value = true;
      nextTick(() => {
        innerShow.value = true;
      });
    } else {
      innerShow.value = false;
    }
  }
);

const transitionName = computed(() => TRANSITION_MAP[props.placement]);
const hostStyle = computed(() => `z-index: ${props.zIndex}; ${portalTheme.varsStyle}`.trim());
const contentStyle = computed(() => styleToString(props.customStyle));

function onAfterLeave() {
  if (!props.show) portalMounted.value = false;
}

function onClose() {
  emit('update:show', false);
  emit('close');
}

function onOverlayTap() {
  if (props.closeOnOverlayClick) {
    onClose();
  }
}

function noop() {
  // 锁滚动
}
</script>

<style lang="scss">
.m-popup-host {
  position: fixed;
  inset: 0;
  pointer-events: none;
}

.m-popup__overlay {
  position: fixed;
  inset: 0;
  pointer-events: auto;
  background-color: rgb(0 0 0 / 50%);

  &--blur {
    backdrop-filter: blur(6px);
  }
}

.m-popup__container {
  position: fixed;
  inset: 0;
  display: flex;
  pointer-events: none;

  &--top {
    align-items: flex-start;
  }

  &--bottom {
    align-items: flex-end;
  }

  &--left {
    justify-content: flex-start;
  }

  &--right {
    justify-content: flex-end;
  }

  &--center {
    align-items: center;
    justify-content: center;
    padding: 0 56rpx;
  }
}

.m-popup__shell {
  pointer-events: auto;

  &--top,
  &--bottom {
    width: 100%;
  }

  &--left,
  &--right {
    height: 100%;
  }

  &--center {
    width: 100%;
    max-width: 620rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}

.m-popup__content {
  position: relative;
  width: 100%;
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  box-sizing: border-box;
  overflow: hidden;

  &--bottom {
    padding-bottom: env(safe-area-inset-bottom);

    &.m-popup__content--round {
      border-radius: 32rpx 32rpx 0 0;
    }
  }

  &--top.m-popup__content--round {
    border-radius: 0 0 32rpx 32rpx;
  }

  &--left,
  &--right {
    width: auto;
    height: 100%;
  }

  &--center.m-popup__content--round {
    border-radius: 28rpx;
  }

  &--transparent {
    background-color: transparent;
    box-shadow: none;
    overflow: visible;
  }
}

.m-popup__handle {
  width: 72rpx;
  height: 8rpx;
  margin: 18rpx auto 8rpx;
  border-radius: var(--m-radius-round);
  background-color: var(--m-border-level-2-color);
}

.m-popup__close-top {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  z-index: 5;
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.m-popup__close-bottom {
  margin-top: 36rpx;
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  border: 2rpx solid rgb(255 255 255 / 72%);
  background-color: rgb(0 0 0 / 32%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.m-popup__close--hover {
  opacity: 0.72;
  transform: scale(0.94);
}
</style>
