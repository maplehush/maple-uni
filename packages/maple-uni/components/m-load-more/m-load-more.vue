<template>
  <view
    :class="['m-load-more', `m-load-more--${status}`, customClass]"
    :style="mergedStyle"
    :hover-class="status === 'idle' || status === 'error' ? 'm-load-more--hover' : ''"
    @click="onTap"
  >
    <template v-if="status === 'idle'">
      <text class="m-load-more__text">{{ idleText }}</text>
    </template>

    <template v-else-if="status === 'loading'">
      <view class="m-load-more__spinner" />
      <text class="m-load-more__text">{{ loadingText }}</text>
    </template>

    <template v-else-if="status === 'nomore'">
      <view class="m-load-more__line m-load-more__line--left" />
      <text class="m-load-more__text m-load-more__text--nomore">{{ nomoreText }}</text>
      <view class="m-load-more__line m-load-more__line--right" />
    </template>

    <template v-else-if="status === 'error'">
      <m-icon name="rotate-ccw" size="28rpx" color="var(--m-primary-color)" />
      <text class="m-load-more__text">{{ errorText }}</text>
      <text class="m-load-more__retry">{{ retryText }}</text>
    </template>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MLoadMore',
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

export type MLoadMoreStatus = 'idle' | 'loading' | 'nomore' | 'error';

export interface MLoadMoreProps {
  status?: MLoadMoreStatus;
  idleText?: string;
  loadingText?: string;
  nomoreText?: string;
  errorText?: string;
  retryText?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MLoadMoreProps>(), {
  status: 'idle',
  idleText: '上拉或点击加载更多',
  loadingText: '正在加载更多...',
  nomoreText: '已经到底啦',
  errorText: '加载失败，',
  retryText: '点击重试',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  load: [];
  retry: [];
}>();

const mergedStyle = computed(() => styleToString(props.customStyle));

function onTap() {
  if (props.status === 'idle') {
    emit('load');
  } else if (props.status === 'error') {
    emit('retry');
  }
}
</script>

<style lang="scss">
@keyframes m-load-more-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.m-load-more {
  width: 100%;
  padding: 32rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;

  &--hover {
    opacity: 0.72;
  }

  &__spinner {
    width: 32rpx;
    height: 32rpx;
    border-radius: 50%;
    border: 3rpx solid rgb(var(--m-primary-rgb) / 18%);
    border-top-color: var(--m-primary-color);
    box-sizing: border-box;
    animation: m-load-more-spin 0.8s linear infinite;
  }

  &__line {
    width: 64rpx;
    height: 2rpx;

    &--left {
      background: linear-gradient(90deg, transparent 0%, var(--m-border-level-2-color) 100%);
    }

    &--right {
      background: linear-gradient(90deg, var(--m-border-level-2-color) 0%, transparent 100%);
    }
  }

  &__text {
    font-size: 26rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.4;

    &--nomore {
      font-size: 24rpx;
      color: var(--m-text-color-placeholder);
    }
  }

  &__retry {
    font-size: 26rpx;
    font-weight: 600;
    color: var(--m-primary-color);
    margin-left: -4rpx;
  }
}

:host {
  display: block;
  width: 100%;
}
</style>
