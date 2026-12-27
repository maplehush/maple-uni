<template>
  <view
    :class="[
      'm-link',
      `m-link--${theme}`,
      {
        'm-link--underline': underline,
        'm-link--disabled': disabled,
      },
      customClass,
    ]"
    :style="mergedStyle"
    :hover-class="disabled ? 'none' : 'm-link--hover'"
    @click="onClick"
  >
    <m-icon v-if="prefixIcon" :name="prefixIcon" size="28rpx" color="currentColor" />
    <text class="m-link__text">
      <slot>{{ content }}</slot>
    </text>
    <m-icon v-if="suffixIcon" :name="suffixIcon" size="28rpx" color="currentColor" />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MLink',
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

export type MLinkTheme = 'primary' | 'default' | 'success' | 'warning' | 'danger';

export interface MLinkProps {
  content?: string;
  theme?: MLinkTheme;
  underline?: boolean;
  disabled?: boolean;
  prefixIcon?: string;
  suffixIcon?: string;
  url?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MLinkProps>(), {
  content: '',
  theme: 'primary',
  underline: false,
  disabled: false,
  prefixIcon: '',
  suffixIcon: '',
  url: '',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
}>();

const mergedStyle = computed(() => styleToString(props.customStyle));

function onClick(event: unknown) {
  if (props.disabled) return;
  emit('click', event);
  if (props.url) {
    uni.navigateTo({ url: props.url });
  }
}
</script>

<style lang="scss">
.m-link {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  font-size: var(--m-font-size-base, 28rpx);
  font-weight: 500;
  line-height: 1.4;
  vertical-align: middle;

  &--primary {
    color: var(--m-primary-color);
  }

  &--default {
    color: var(--m-text-color-primary);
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

  &--underline &__text {
    text-decoration: underline;
    text-underline-offset: 6rpx;
  }

  &--hover {
    opacity: 0.72;
  }

  &--disabled {
    color: var(--m-text-color-disabled);
    opacity: 0.7;
  }
}
</style>
