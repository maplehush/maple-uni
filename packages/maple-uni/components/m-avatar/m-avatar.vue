<template>
  <view :class="['m-avatar', `m-avatar--${shape}`, customClass]" :style="avatarStyle" @click="emit('click', $event)">
    <image v-if="src && !loadError" class="m-avatar__img" :src="src" mode="aspectFill" @error="loadError = true" />
    <text v-else-if="text" class="m-avatar__text">{{ text }}</text>
    <m-icon v-else :name="icon" :size="iconSize" color="currentColor" />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MAvatar',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref, watch } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';

export type MAvatarSize = 'small' | 'medium' | 'large' | number | string;

export interface MAvatarProps {
  src?: string;
  text?: string;
  icon?: string;
  size?: MAvatarSize;
  shape?: 'circle' | 'square';
  background?: string;
  color?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const SIZE_MAP: Record<string, string> = {
  small: '64rpx',
  medium: '84rpx',
  large: '108rpx',
};

const props = withDefaults(defineProps<MAvatarProps>(), {
  src: '',
  text: '',
  icon: 'user',
  size: 'medium',
  shape: 'circle',
  background: '',
  color: '',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
}>();

const loadError = ref(false);

watch(
  () => props.src,
  () => {
    loadError.value = false;
  }
);

const resolvedSize = computed(() => {
  if (typeof props.size === 'string' && SIZE_MAP[props.size]) {
    return SIZE_MAP[props.size];
  }
  return addUnit(props.size) || '84rpx';
});

const iconSize = computed(() => {
  if (props.size === 'small') return '32rpx';
  if (props.size === 'large') return '50rpx';
  return '40rpx';
});

const avatarStyle = computed(() => {
  const parts = [`width: ${resolvedSize.value};`, `height: ${resolvedSize.value};`];
  if (props.background) parts.push(`background-color: ${props.background};`);
  if (props.color) parts.push(`color: ${props.color};`);
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});
</script>

<style lang="scss">
.m-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  vertical-align: middle;
  background-color: var(--m-primary-color-light);
  color: var(--m-primary-color);
  font-weight: 700;

  &--circle {
    border-radius: 50%;
  }

  &--square {
    border-radius: var(--m-radius-default);
  }

  &__img {
    width: 100%;
    height: 100%;
    display: block;
  }

  &__text {
    font-size: 30rpx;
    line-height: 1;
  }
}
</style>
