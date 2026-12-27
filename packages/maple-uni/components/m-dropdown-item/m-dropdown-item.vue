<template>
  <view v-if="mounted" :class="['m-dropdown-item', `m-dropdown-item--${direction}`]" :style="portalStyle">
    <m-transition
      :show="isOpen"
      name="fade"
      :duration="180"
      custom-class="m-dropdown-item__mask"
      @click="close"
      @after-leave="onAfterLeave"
    />

    <m-transition
      :show="isOpen"
      :name="direction === 'up' ? 'slide-up' : 'slide-down'"
      :duration="200"
      custom-class="m-dropdown-item__content"
    >
      <slot>
        <view
          v-for="opt in options"
          :key="opt.value"
          :class="[
            'm-dropdown-item__option',
            {
              'm-dropdown-item__option--active': opt.value === modelValue,
              'm-dropdown-item__option--disabled': opt.disabled,
            },
          ]"
          @click="onSelect(opt)"
        >
          <text>{{ opt.label }}</text>
          <m-icon v-if="opt.value === modelValue" name="check" size="30rpx" color="var(--m-primary-color)" />
        </view>
      </slot>
    </m-transition>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MDropdownItem',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { M_DROPDOWN_KEY, type MDropdownOption } from '../m-dropdown-menu/types';
import MIcon from '../m-icon/m-icon.vue';
import MTransition from '../m-transition/m-transition.vue';

export interface MDropdownItemProps {
  modelValue?: string | number;
  title?: string;
  options?: MDropdownOption[];
  disabled?: boolean;
}

const props = withDefaults(defineProps<MDropdownItemProps>(), {
  modelValue: '',
  title: '',
  options: () => [],
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
  change: [value: string | number];
}>();

const menu = inject(M_DROPDOWN_KEY, null);
const uid = `dd-${Math.random().toString(36).slice(2, 9)}`;

const direction = computed(() => menu?.direction.value || 'down');
const isOpen = computed(() => menu?.activeId.value === uid);
const mounted = ref(false);

watch(isOpen, (val) => {
  if (val) mounted.value = true;
});

function onAfterLeave() {
  if (!isOpen.value) mounted.value = false;
}

const portalStyle = computed(() => {
  const rect = menu?.barRect.value;
  if (!rect) return '';
  if (direction.value === 'up') {
    const bottom = Math.max(0, rect.windowHeight - rect.top);
    return `top: 0; bottom: ${bottom}px;`;
  }
  return `top: ${rect.bottom}px; bottom: 0;`;
});

const displayTitle = computed(() => {
  if (props.title) return props.title;
  const found = props.options.find((o) => o.value === props.modelValue);
  return found?.label || '请选择';
});

onMounted(() => {
  menu?.registerItem({ id: uid, title: displayTitle.value, disabled: props.disabled });
});

watch([displayTitle, () => props.disabled], () => {
  menu?.updateItem({ id: uid, title: displayTitle.value, disabled: props.disabled });
});

onBeforeUnmount(() => {
  menu?.unregisterItem(uid);
});

function close() {
  menu?.closeAll();
}

function onSelect(opt: MDropdownOption) {
  if (opt.disabled) return;
  emit('update:modelValue', opt.value);
  emit('change', opt.value);
  close();
}

defineExpose({ close });
</script>

<style lang="scss">
.m-dropdown-item {
  position: fixed;
  left: 0;
  right: 0;
  z-index: 900;
  overflow: hidden;

  &--up {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
  }

  &__mask {
    position: absolute;
    inset: 0;
    background-color: rgb(0 0 0 / 45%);
    z-index: 0;
  }

  &__content {
    position: relative;
    z-index: 1;
    width: 100%;
    max-height: 75%;
    overflow-y: auto;
    background-color: var(--m-bg-color-container);
    border-radius: 0 0 24rpx 24rpx;
    box-shadow: 0 16rpx 36rpx rgb(0 0 0 / 12%);
  }

  &--up &__content {
    border-radius: 24rpx 24rpx 0 0;
    box-shadow: 0 -12rpx 32rpx rgb(0 0 0 / 12%);
  }

  &__option {
    padding: 28rpx 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 28rpx;
    color: var(--m-text-color-primary);
    border-bottom: 1rpx solid var(--m-border-level-1-color);

    &:last-child {
      border-bottom: none;
    }

    &--active {
      color: var(--m-primary-color);
      font-weight: 600;
    }

    &--disabled {
      color: var(--m-text-color-disabled);
    }
  }
}
</style>
