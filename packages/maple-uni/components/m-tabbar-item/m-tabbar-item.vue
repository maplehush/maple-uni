<template>
  <view
    :class="['m-tabbar__item', { 'm-tabbar__item--active': active, 'm-tabbar__item--disabled': disabled }, customClass]"
    :style="itemStyle"
    @click="onClick"
  >
    <m-badge :dot="dot" :count="badge">
      <slot name="icon" :active="active">
        <m-icon v-if="icon" :name="icon" size="40rpx" color="currentColor" />
      </slot>
    </m-badge>
    <text class="m-tabbar__label">
      <slot>{{ label }}</slot>
    </text>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MTabbarItem',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, inject } from 'vue';
import { styleToString } from '../../common/utils/unit';
import MBadge from '../m-badge/m-badge.vue';
import MIcon from '../m-icon/m-icon.vue';
import { M_TABBAR_KEY, type MTabbarValue } from '../m-tabbar/types';

export interface MTabbarItemProps {
  value: MTabbarValue;
  label?: string;
  icon?: string;
  badge?: string | number;
  dot?: boolean;
  disabled?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MTabbarItemProps>(), {
  label: '',
  icon: '',
  badge: '',
  dot: false,
  disabled: false,
  customClass: '',
  customStyle: '',
});

const tabbar = inject(M_TABBAR_KEY, null);
const active = computed(() => tabbar?.modelValue.value === props.value);

const itemStyle = computed(() => {
  const color = props.disabled
    ? ''
    : active.value
      ? tabbar?.activeColor.value
        ? `color: ${tabbar.activeColor.value};`
        : ''
      : tabbar?.inactiveColor.value
        ? `color: ${tabbar.inactiveColor.value};`
        : '';
  const extra = styleToString(props.customStyle);
  return `${color} ${extra}`.trim();
});

function onClick() {
  if (props.disabled || !tabbar) return;
  tabbar.selectValue(props.value, {
    value: props.value,
    label: props.label,
    icon: props.icon,
    badge: props.badge,
    dot: props.dot,
    disabled: props.disabled,
  });
}
</script>
