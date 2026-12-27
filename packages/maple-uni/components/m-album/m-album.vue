<template>
  <view :class="['m-album', `m-album--cols-${resolvedCols}`, customClass]" :style="gridStyle">
    <view
      v-for="(url, index) in displayUrls"
      :key="`${url}-${index}`"
      :class="['m-album__item', { 'm-album__item--single': urls.length === 1 }]"
      :style="itemStyle"
      @click="onPreview(index)"
    >
      <image class="m-album__img" :src="url" mode="aspectFill" :lazy-load="true" />
      <view v-if="index === displayUrls.length - 1 && overflowCount > 0" class="m-album__more">
        +{{ overflowCount }}
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MAlbum',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { addUnit, styleToString } from '../../common/utils/unit';

export interface MAlbumProps {
  urls?: string[];
  maxCount?: number;
  columns?: number;
  gutter?: number;
  radius?: string | number;
  singleWidth?: string | number;
  singleHeight?: string | number;
  preview?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MAlbumProps>(), {
  urls: () => [],
  maxCount: 9,
  columns: 0,
  gutter: 12,
  radius: '12rpx',
  singleWidth: '420rpx',
  singleHeight: '300rpx',
  preview: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [payload: { index: number; url: string }];
}>();

const displayUrls = computed(() => props.urls.slice(0, props.maxCount));
const overflowCount = computed(() => Math.max(0, props.urls.length - props.maxCount));

const resolvedCols = computed(() => {
  if (props.columns > 0) return props.columns;
  const len = displayUrls.value.length;
  if (len <= 1) return 1;
  if (len === 2 || len === 4) return 2;
  return 3;
});

const gridStyle = computed(() => {
  const parts = [`grid-template-columns: repeat(${resolvedCols.value}, minmax(0, 1fr));`, `gap: ${props.gutter}rpx;`];
  if (props.urls.length === 1) {
    parts.push(`width: ${addUnit(props.singleWidth)};`);
  }
  const extra = styleToString(props.customStyle);
  if (extra) parts.push(extra);
  return parts.join(' ');
});

const itemStyle = computed(() => {
  const parts = [`border-radius: ${addUnit(props.radius) || '12rpx'};`];
  if (props.urls.length === 1) {
    parts.push(`height: ${addUnit(props.singleHeight)};`);
  }
  return parts.join(' ');
});

function onPreview(index: number) {
  const current = props.urls[index];
  if (!current) return;
  emit('click', { index, url: current });
  if (props.preview) {
    uni.previewImage({
      current,
      urls: props.urls,
    });
  }
}
</script>

<style lang="scss">
.m-album {
  display: grid;
  width: 100%;
  box-sizing: border-box;

  &__item {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    overflow: hidden;
    background-color: var(--m-bg-color-secondarycontainer);

    &--single {
      aspect-ratio: auto;
    }
  }

  &__img {
    width: 100%;
    height: 100%;
    display: block;
  }

  &__more {
    position: absolute;
    inset: 0;
    background-color: rgb(0 0 0 / 52%);
    color: #fff;
    font-size: 36rpx;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
