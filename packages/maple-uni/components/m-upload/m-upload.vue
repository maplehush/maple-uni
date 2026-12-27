<template>
  <view :class="['m-upload', { 'm-upload--disabled': disabled }, customClass]" :style="mergedStyle">
    <view v-for="(file, index) in modelValue" :key="`${file.url}-${index}`" class="m-upload__item">
      <image class="m-upload__img" :src="file.url" mode="aspectFill" @click="onPreview(file.url)" />
      <view v-if="file.status === 'uploading'" class="m-upload__mask">
        <m-icon name="loader-circle" size="34rpx" color="#ffffff" :spin="true" />
        <text class="m-upload__status-text">上传中</text>
      </view>
      <view v-if="file.status === 'failed'" class="m-upload__mask" @click.stop="onRetry(index)">
        <m-icon name="circle-alert" size="34rpx" color="#ffffff" />
        <text class="m-upload__status-text">上传失败</text>
      </view>
      <view
        v-if="deletable && !disabled && file.status !== 'uploading'"
        class="m-upload__del"
        @click.stop="onDelete(index)"
      >
        <m-icon name="x" size="20rpx" color="#ffffff" />
      </view>
    </view>

    <view
      v-if="modelValue.length < maxCount"
      class="m-upload__add"
      hover-class="m-upload__add--hover"
      @click="onChoose"
    >
      <m-icon name="camera" size="44rpx" color="var(--m-text-color-placeholder)" />
      <text class="m-upload__add-text">{{ modelValue.length }} / {{ maxCount }}</text>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MUpload',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';
import type { MUploadFile, MUploadProps } from './types';

const props = withDefaults(defineProps<MUploadProps>(), {
  modelValue: () => [],
  maxCount: 9,
  retryable: false,
  maxSize: 0,
  maxSelectCount: 9,
  disabled: false,
  deletable: true,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [files: MUploadFile[]];
  add: [files: MUploadFile[]];
  retry: [payload: { index: number; file: MUploadFile }];
  oversize: [files: MUploadFile[]];
  remove: [payload: { index: number; file: MUploadFile }];
}>();

const mergedStyle = computed(() => styleToString(props.customStyle));

function onChoose() {
  if (props.disabled) return;
  const remain = Math.max(0, props.maxCount - props.modelValue.length);
  if (remain === 0) return;
  uni.chooseImage({
    count: Math.min(remain, Math.max(1, props.maxSelectCount), 9),
    sizeType: ['compressed'],
    success: (res) => {
      const paths = Array.isArray(res.tempFilePaths) ? res.tempFilePaths : [res.tempFilePaths];
      const tempFiles = Array.isArray(res.tempFiles) ? res.tempFiles : [];
      const selected: MUploadFile[] = paths.map((url, index) => ({
        url,
        size: tempFiles[index]?.size,
        status: 'done',
      }));
      const oversized = selected.filter((file) => props.maxSize > 0 && (file.size ?? 0) > props.maxSize);
      if (oversized.length) emit('oversize', oversized);
      const capacity = Math.max(0, props.maxCount - props.modelValue.length);
      const added = selected.filter((file) => !oversized.includes(file)).slice(0, capacity);
      if (!added.length) return;
      emit('update:modelValue', [...props.modelValue, ...added]);
      emit('add', added);
    },
  });
}

function onRetry(index: number) {
  const file = props.modelValue[index];
  if (props.disabled || !props.retryable || file?.status !== 'failed') return;
  emit('retry', { index, file });
}

function onDelete(index: number) {
  const target = props.modelValue[index];
  if (!target || props.disabled || !props.deletable || target.status === 'uploading') return;
  const next = props.modelValue.filter((_, i) => i !== index);
  emit('update:modelValue', next);
  emit('remove', { index, file: target });
}

function onPreview(current: string) {
  uni.previewImage({
    current,
    urls: props.modelValue.map((f) => f.url),
  });
}
</script>

<style lang="scss">
.m-upload {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16rpx;
  width: 100%;

  &--disabled {
    opacity: 0.55;
  }

  &__item,
  &__add {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    border-radius: var(--m-radius-default);
    overflow: hidden;
    box-sizing: border-box;
  }

  &__img {
    width: 100%;
    height: 100%;
    display: block;
  }

  &__mask {
    position: absolute;
    inset: 0;
    z-index: 1;
    flex-direction: column;
    gap: 10rpx;
    background-color: rgb(0 0 0 / 48%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__status-text {
    color: #fff;
    font-size: 24rpx;
  }

  &__del {
    z-index: 5;
    position: absolute;
    top: 8rpx;
    right: 8rpx;
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    background-color: rgb(0 0 0 / 56%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__add {
    background-color: var(--m-bg-color-secondarycontainer);
    border: 2rpx dashed var(--m-border-level-2-color);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8rpx;

    &--hover {
      opacity: 0.78;
    }
  }

  &__add-text {
    font-size: 20rpx;
    color: var(--m-text-color-placeholder);
  }
}
</style>
