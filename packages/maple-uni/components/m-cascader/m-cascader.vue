<template>
  <m-popup :show="show" placement="bottom" :round="true" @update:show="onVisibleChange">
    <view class="m-cascader">
      <view class="m-cascader__header">
        <text class="m-cascader__title">{{ title }}</text>
        <view class="m-cascader__close" @click="onClose">
          <m-icon name="x" size="36rpx" color="var(--m-text-color-secondary)" />
        </view>
      </view>

      <!-- 模式 A：顶部 Tab 切换 -->
      <view v-if="theme === 'tab'" class="m-cascader__tabs">
        <view
          v-for="(tab, idx) in tabs"
          :key="idx"
          :class="['m-cascader__tab', { 'm-cascader__tab--active': idx === activeLevel }]"
          @click="activeLevel = idx"
        >
          <text>{{ tab.selected ? tab.selected.label : placeholder }}</text>
          <view v-if="idx === activeLevel" class="m-cascader__tab-bar" />
        </view>
      </view>

      <!-- 模式 B：TDesign 风格垂直步骤路径 -->
      <view v-else class="m-cascader__steps">
        <view
          v-for="(tab, idx) in tabs"
          :key="idx"
          :class="['m-cascader__step', { 'm-cascader__step--active': idx === activeLevel }]"
          @click="activeLevel = idx"
        >
          <view :class="['m-cascader__step-dot', { 'm-cascader__step-dot--filled': Boolean(tab.selected) }]" />
          <text class="m-cascader__step-label">{{ tab.selected ? tab.selected.label : placeholder }}</text>
        </view>
      </view>

      <!-- 选项列表 -->
      <scroll-view class="m-cascader__list" :scroll-y="true">
        <view
          v-for="opt in currentOptions"
          :key="opt.value"
          :class="['m-cascader__option', { 'm-cascader__option--selected': isSelected(opt) }]"
          hover-class="m-cascader__option--hover"
          @click="onSelect(opt)"
        >
          <text class="m-cascader__option-label">{{ opt.label }}</text>
          <view v-if="isSelected(opt)" class="m-cascader__check" />
        </view>
      </scroll-view>
    </view>
  </m-popup>
</template>

<script lang="ts">
export default {
  name: 'MCascader',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import MIcon from '../m-icon/m-icon.vue';
import MPopup from '../m-popup/m-popup.vue';
import type { MCascaderOption, MCascaderProps } from './types';

interface TabLevel {
  options: MCascaderOption[];
  selected?: MCascaderOption;
}

const props = withDefaults(defineProps<MCascaderProps>(), {
  show: false,
  modelValue: () => [],
  options: () => [],
  title: '请选择',
  theme: 'tab',
  placeholder: '请选择',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  'update:modelValue': [values: Array<string | number>];
  finish: [payload: { values: Array<string | number>; options: MCascaderOption[] }];
  close: [];
}>();

const selectedPath = ref<MCascaderOption[]>([]);
const activeLevel = ref(0);

function syncFromModelValue() {
  const path: MCascaderOption[] = [];
  let cursor = props.options;
  for (const val of props.modelValue) {
    const found = cursor.find((o) => o.value === val);
    if (!found) break;
    path.push(found);
    cursor = found.children || [];
  }
  selectedPath.value = path;
  activeLevel.value = path.length > 0 && cursor.length > 0 ? path.length : Math.max(0, path.length - 1);
}

watch(
  () => [props.show, props.modelValue],
  () => {
    if (props.show) syncFromModelValue();
  },
  { immediate: true, deep: true }
);

const tabs = computed<TabLevel[]>(() => {
  const list: TabLevel[] = [];
  let cursor = props.options;
  for (let i = 0; i < selectedPath.value.length; i += 1) {
    const sel = selectedPath.value[i];
    list.push({ options: cursor, selected: sel });
    cursor = sel.children || [];
  }
  if (cursor.length > 0) {
    list.push({ options: cursor, selected: undefined });
  }
  return list;
});

const currentOptions = computed(() => tabs.value[activeLevel.value]?.options || []);

function isSelected(opt: MCascaderOption): boolean {
  return selectedPath.value[activeLevel.value]?.value === opt.value;
}

function onSelect(opt: MCascaderOption) {
  const nextPath = [...selectedPath.value.slice(0, activeLevel.value), opt];
  selectedPath.value = nextPath;

  if (opt.children && opt.children.length > 0) {
    activeLevel.value = nextPath.length;
    return;
  }

  const values = nextPath.map((o) => o.value);
  emit('update:modelValue', values);
  emit('update:show', false);
  emit('finish', { values, options: nextPath });
}

function onVisibleChange(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('close');
}

function onClose() {
  emit('update:show', false);
  emit('close');
}
</script>

<style lang="scss">
.m-cascader {
  height: 68vh;
  display: flex;
  flex-direction: column;
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);

  &__header {
    height: 96rpx;
    padding: 0 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }

  &__title {
    font-size: 32rpx;
    font-weight: 700;
  }

  &__close {
    padding: 8rpx;
  }

  &__tabs {
    display: flex;
    align-items: center;
    gap: 32rpx;
    padding: 0 32rpx;
    border-bottom: 1rpx solid var(--m-border-level-1-color);
    flex-shrink: 0;
  }

  &__tab {
    position: relative;
    padding: 18rpx 0;
    font-size: 28rpx;
    color: var(--m-text-color-secondary);

    &--active {
      color: var(--m-primary-color);
      font-weight: 700;
    }
  }

  &__tab-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 6rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-primary-color);
  }

  &__steps {
    padding: 16rpx 32rpx 12rpx;
    border-bottom: 1rpx solid var(--m-border-level-1-color);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
  }

  &__step {
    position: relative;
    display: flex;
    align-items: center;
    height: 68rpx;
    padding-left: 36rpx;
    font-size: 28rpx;
    color: var(--m-text-color-primary);

    &::before {
      content: '';
      position: absolute;
      left: 7rpx;
      top: 34rpx;
      bottom: -34rpx;
      width: 2rpx;
      background-color: var(--m-primary-color);
      z-index: 1;
    }

    &:last-child::before {
      display: none;
    }

    &--active {
      color: var(--m-primary-color);
      font-weight: 700;
    }
  }

  &__step-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__step-dot {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
    width: 16rpx;
    height: 16rpx;
    border-radius: 50%;
    border: 4rpx solid var(--m-primary-color);
    background-color: var(--m-bg-color-container, #fff);
    box-sizing: border-box;

    &--filled {
      background-color: var(--m-primary-color);
    }
  }

  &__list {
    flex: 1;
    min-height: 0;
  }

  &__option {
    padding: 28rpx 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 28rpx;

    &--selected {
      color: var(--m-primary-color);
      font-weight: 600;
    }

    &--hover {
      background-color: var(--m-bg-color-secondarycontainer);
    }
  }

  /* 4.5rpx 加粗对勾 */
  &__check {
    width: 12rpx;
    height: 22rpx;
    margin-top: -4rpx;
    border-right: 4.5rpx solid var(--m-primary-color);
    border-bottom: 4.5rpx solid var(--m-primary-color);
    border-radius: 2rpx;
    transform: rotate(45deg);
  }
}
</style>
