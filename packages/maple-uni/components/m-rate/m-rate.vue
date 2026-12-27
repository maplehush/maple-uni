<template>
  <view :class="['m-rate', { 'm-rate--disabled': disabled }, customClass]" :style="mergedStyle">
    <view v-for="idx in count" :key="idx" class="m-rate__item" @click="onSelect(idx)">
      <m-icon name="star" :size="size" :color="idx <= modelValue ? activeColor : voidColor" />
      <view v-if="allowHalf" class="m-rate__half-hit" @click.stop="onSelect(idx - 0.5)" />
      <view v-if="allowHalf && idx - 0.5 === modelValue" class="m-rate__half-active">
        <m-icon name="star" :size="size" :color="activeColor" />
      </view>
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MRate',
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

export interface MRateProps {
  modelValue?: number;
  count?: number;
  allowHalf?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  size?: string | number;
  activeColor?: string;
  voidColor?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MRateProps>(), {
  modelValue: 0,
  count: 5,
  allowHalf: false,
  readonly: false,
  disabled: false,
  size: '42rpx',
  activeColor: '#f59e0b',
  voidColor: '#d4d4d8',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
}>();

const mergedStyle = computed(() => styleToString(props.customStyle));

function onSelect(score: number) {
  if (props.readonly || props.disabled) return;
  emit('update:modelValue', score);
  emit('change', score);
}
</script>

<style lang="scss">
.m-rate {
  display: inline-flex;
  align-items: center;
  gap: 12rpx;
  vertical-align: middle;

  &--disabled {
    opacity: 0.48;
  }

  &__item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  &__half-hit {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 50%;
    z-index: 2;
  }

  &__half-active {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 50%;
    overflow: hidden;
    pointer-events: none;
  }
}
</style>
