<template>
  <view :class="['m-image', { 'm-image--round': round }, customClass]" :style="wrapStyle" @click="onClick">
    <image
      v-if="src && status !== 'error'"
      :class="['m-image__img', { 'm-image__img--fade': fadeShow, 'm-image__img--loaded': status === 'loaded' }]"
      :src="src"
      :mode="mode"
      :lazy-load="lazyLoad"
      :webp="webp"
      :show-menu-by-longpress="showMenuByLongpress"
      @load="onLoad"
      @error="onError"
    />

    <view v-if="status === 'loading' && src" class="m-image__placeholder">
      <slot name="loading">
        <view class="m-image__shimmer" />
      </slot>
    </view>

    <view v-if="status === 'error' || !src" class="m-image__error">
      <slot name="error">
        <m-icon name="image-off" size="44rpx" color="var(--m-text-color-placeholder)" />
      </slot>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MImage',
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

export type MImageMode =
  | 'scaleToFill'
  | 'aspectFit'
  | 'aspectFill'
  | 'widthFix'
  | 'heightFix'
  | 'top'
  | 'bottom'
  | 'center'
  | 'left'
  | 'right'
  | 'top left'
  | 'top right'
  | 'bottom left'
  | 'bottom right';

export interface MImageProps {
  src?: string;
  mode?: MImageMode;
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  round?: boolean;
  lazyLoad?: boolean;
  webp?: boolean;
  fadeShow?: boolean;
  showMenuByLongpress?: boolean;
  preview?: boolean;
  previewList?: string[];
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MImageProps>(), {
  src: '',
  mode: 'aspectFill',
  width: '100%',
  height: '240rpx',
  radius: '16rpx',
  round: false,
  lazyLoad: true,
  webp: false,
  fadeShow: true,
  showMenuByLongpress: false,
  preview: false,
  previewList: () => [],
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  load: [event: unknown];
  error: [event: unknown];
  click: [event: unknown];
}>();

const status = ref<'loading' | 'loaded' | 'error'>(props.src ? 'loading' : 'error');

watch(
  () => props.src,
  (val) => {
    status.value = val ? 'loading' : 'error';
  }
);

const wrapStyle = computed(() => {
  const parts = [
    `width: ${addUnit(props.width) || '100%'};`,
    `height: ${addUnit(props.height) || '240rpx'};`,
    `border-radius: ${props.round ? '50%' : addUnit(props.radius) || '16rpx'};`,
  ];
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});

function onLoad(event: unknown) {
  status.value = 'loaded';
  emit('load', event);
}

function onError(event: unknown) {
  status.value = 'error';
  emit('error', event);
}

function onClick(event: unknown) {
  emit('click', event);
  if (props.preview && props.src && status.value === 'loaded') {
    const urls = props.previewList.length > 0 ? props.previewList : [props.src];
    uni.previewImage({
      current: props.src,
      urls,
    });
  }
}
</script>

<style lang="scss">
@keyframes m-image-shimmer {
  0% {
    background-position: 100% 0;
  }

  100% {
    background-position: -100% 0;
  }
}

.m-image {
  position: relative;
  display: inline-block;
  overflow: hidden;
  background-color: var(--m-bg-color-secondarycontainer);
  vertical-align: top;

  &__img {
    width: 100%;
    height: 100%;
    display: block;

    &--fade {
      opacity: 0;
      transition: opacity 0.24s ease;
    }

    &--loaded {
      opacity: 1;
    }
  }

  &__placeholder,
  &__error {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__shimmer {
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      var(--m-bg-color-secondarycontainer) 25%,
      var(--m-bg-color-component) 50%,
      var(--m-bg-color-secondarycontainer) 75%
    );
    background-size: 200% 100%;
    animation: m-image-shimmer 1.4s ease-in-out infinite;
  }
}

:host {
  display: inline-block;
  vertical-align: top;
}
</style>
