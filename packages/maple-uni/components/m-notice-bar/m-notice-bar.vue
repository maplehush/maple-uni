<template>
  <view
    v-if="visible"
    :class="['m-notice-bar', `m-notice-bar--${theme}`, { 'm-notice-bar--wrap': wrapable }, customClass]"
    :style="mergedStyle"
    @click="emit('click', $event)"
  >
    <m-icon v-if="icon" :name="icon" size="32rpx" custom-class="m-notice-bar__icon" />

    <view class="m-notice-bar__content">
      <text v-if="content">{{ content }}</text>
      <slot v-else />
    </view>

    <view v-if="closable" class="m-notice-bar__right" @click.stop="onClose">
      <m-icon name="x" size="28rpx" />
    </view>
    <view v-else-if="isLink" class="m-notice-bar__right">
      <m-icon name="chevron-right" size="30rpx" />
    </view>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MNoticeBar',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, ref } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MIcon from '../m-icon/m-icon.vue';

export type MNoticeBarTheme = 'warning' | 'primary' | 'success' | 'danger';

export interface MNoticeBarProps {
  content?: string;
  theme?: MNoticeBarTheme;
  icon?: string;
  wrapable?: boolean;
  closable?: boolean;
  isLink?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MNoticeBarProps>(), {
  content: '',
  theme: 'warning',
  icon: 'volume-2',
  wrapable: false,
  closable: false,
  isLink: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  click: [event: unknown];
  close: [];
}>();

const visible = ref(true);
const mergedStyle = computed(() => styleToString(props.customStyle));

function onClose() {
  visible.value = false;
  emit('close');
}
</script>

<style lang="scss">
@use '../../styles/mixins' as *;

.m-notice-bar {
  display: flex;
  align-items: center;
  gap: 14rpx;
  padding: 20rpx 24rpx;
  box-sizing: border-box;
  border-radius: var(--m-radius-default);
  font-size: 26rpx;
  line-height: 1.45;

  &--warning {
    background-color: var(--m-warning-color-light);
    color: var(--m-warning-color);
  }

  &--primary {
    background-color: var(--m-primary-color-light);
    color: var(--m-primary-color);
  }

  &--success {
    background-color: var(--m-success-color-light);
    color: var(--m-success-color);
  }

  &--danger {
    background-color: var(--m-danger-color-light);
    color: var(--m-danger-color);
  }

  &__icon {
    flex-shrink: 0;
  }

  &__content {
    @include m-ellipsis(1);

    flex: 1;
    min-width: 0;
  }

  &--wrap {
    align-items: flex-start;

    .m-notice-bar__content {
      white-space: normal;
      overflow: visible;
    }
  }

  &__right {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    opacity: 0.8;
  }
}
</style>
