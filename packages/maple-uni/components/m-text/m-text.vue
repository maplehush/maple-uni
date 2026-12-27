<template>
  <view
    :class="['m-text-wrap', { 'm-text-wrap--block': lines > 0 }, customClass]"
    :style="mergedStyle"
    @click="onClick"
  >
    <text
      :class="[
        'm-text',
        `m-text--${type}`,
        {
          'm-text--bold': bold,
          'm-text--ellipsis': lines === 1,
          'm-text--clamp': lines > 1,
        },
      ]"
      :style="textStyle"
      :selectable="selectable"
    >
      {{ displayText }}
    </text>
    <m-icon
      v-if="copyable"
      name="copy"
      size="26rpx"
      color="var(--m-text-color-placeholder)"
      custom-class="m-text__copy"
    />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MText',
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
import MIcon from '../m-icon/m-icon.vue';

export type MTextType = 'default' | 'secondary' | 'primary' | 'success' | 'warning' | 'danger';
export type MTextMode = 'text' | 'price' | 'phone';

export interface MTextProps {
  text?: string | number;
  type?: MTextType;
  mode?: MTextMode;
  size?: string | number;
  color?: string;
  bold?: boolean;
  lines?: number;
  encrypt?: boolean;
  copyable?: boolean;
  selectable?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MTextProps>(), {
  text: '',
  type: 'default',
  mode: 'text',
  size: '',
  color: '',
  bold: false,
  lines: 0,
  encrypt: false,
  copyable: false,
  selectable: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
  copy: [value: string];
}>();

const rawText = computed(() => String(props.text ?? ''));

const displayText = computed(() => {
  const val = rawText.value;
  if (props.mode === 'price') {
    const num = Number(val);
    if (!Number.isNaN(num)) return `¥${num.toFixed(2)}`;
  }
  if (props.mode === 'phone' && props.encrypt && val.length >= 7) {
    return `${val.slice(0, 3)}****${val.slice(-4)}`;
  }
  return val;
});

const mergedStyle = computed(() => styleToString(props.customStyle));

const textStyle = computed(() => {
  const parts: string[] = [];
  if (props.size) parts.push(`font-size: ${addUnit(props.size)};`);
  if (props.color) parts.push(`color: ${props.color};`);
  if (props.lines > 1) parts.push(`-webkit-line-clamp: ${props.lines};`);
  return parts.join(' ');
});

function onClick(event: unknown) {
  emit('click', event);
  if (props.copyable && rawText.value) {
    uni.setClipboardData({
      data: rawText.value,
      success: () => {
        emit('copy', rawText.value);
      },
    });
  }
}
</script>

<style lang="scss">
.m-text-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  vertical-align: middle;

  &--block {
    display: flex;
    width: 100%;
  }
}

.m-text {
  font-size: var(--m-font-size-base, 28rpx);
  line-height: 1.45;
  color: var(--m-text-color-primary);

  &--secondary {
    color: var(--m-text-color-secondary);
  }

  &--primary {
    color: var(--m-primary-color);
  }

  &--success {
    color: var(--m-success-color);
  }

  &--warning {
    color: var(--m-warning-color);
  }

  &--danger {
    color: var(--m-danger-color);
  }

  &--bold {
    font-weight: 700;
  }

  &--ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &--clamp {
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-box-orient: vertical;
  }

  &__copy {
    flex-shrink: 0;
  }
}
</style>
