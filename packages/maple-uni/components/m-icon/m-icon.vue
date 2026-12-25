<template>
  <image
    v-if="isImg"
    :class="['m-icon', 'm-icon--img', { 'm-icon--spin': spin }, customClass]"
    :src="name"
    mode="aspectFit"
    :style="imgStyle"
    @click="onClick"
  />
  <text
    v-else
    :class="['m-icon', 'm-icon-glyph', `${prefix}-${name}`, { 'm-icon--spin': spin }, customClass]"
    :style="glyphStyle"
    @click="onClick"
  />
</template>

<script lang="ts">
export default {
  name: 'MIcon',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { addUnit, isImagePath, styleToString } from '../../common/utils/unit';

export interface MIconProps {
  name?: string;
  size?: string | number;
  color?: string;
  prefix?: string;
  spin?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MIconProps>(), {
  name: '',
  size: '36rpx',
  color: '',
  prefix: 'm-icon',
  spin: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [payload: { name: string }];
}>();

const isImg = computed(() => isImagePath(props.name));
const computedSize = computed(() => addUnit(props.size) || '36rpx');

const imgStyle = computed(() => {
  const extra = styleToString(props.customStyle);
  return `width: ${computedSize.value}; height: ${computedSize.value}; ${extra}`;
});

const glyphStyle = computed(() => {
  const colorPart = props.color ? `color: ${props.color};` : '';
  const extra = styleToString(props.customStyle);
  return `font-size: ${computedSize.value}; ${colorPart} ${extra}`;
});

function onClick() {
  emit('click', { name: props.name });
}
</script>

<style lang="scss">
@use './font';

@keyframes m-icon-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.m-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  color: currentcolor;
  line-height: 1;
  flex-shrink: 0;

  &--img {
    display: inline-block;
  }

  &--spin {
    animation: m-icon-spin 0.9s linear infinite;
  }
}
</style>
