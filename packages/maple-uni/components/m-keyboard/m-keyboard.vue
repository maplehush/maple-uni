<template>
  <m-popup
    :show="show"
    placement="bottom"
    :overlay="overlay"
    :close-on-overlay-click="true"
    :round="true"
    @update:show="onVisibleChange"
  >
    <view class="m-keyboard">
      <view class="m-keyboard__header">
        <text class="m-keyboard__title">{{ resolvedTitle }}</text>
        <view class="m-keyboard__done" @click="onConfirm">{{ confirmText }}</view>
      </view>

      <!-- 模式 A：车牌号键盘 -->
      <view v-if="mode === 'plate'" class="m-keyboard__plate">
        <view v-for="(row, rIdx) in plateRows" :key="rIdx" class="m-keyboard__plate-row">
          <view
            v-for="key in row"
            :key="key"
            :class="[
              'm-keyboard__plate-key',
              {
                'm-keyboard__plate-key--fn': key === 'SWITCH' || key === 'DEL',
                'm-keyboard__plate-key--wide': key === 'SWITCH' || key === 'DEL',
              },
            ]"
            hover-class="m-keyboard__key--hover"
            :hover-stay-time="60"
            @click="onPlateKeyTap(key)"
          >
            <m-icon v-if="key === 'DEL'" name="delete" size="34rpx" color="var(--m-text-color-primary)" />
            <text v-else-if="key === 'SWITCH'">{{ plateTab === 'province' ? 'ABC' : '省' }}</text>
            <text v-else>{{ key }}</text>
          </view>
        </view>
      </view>

      <!-- 模式 B：数字 / 小数点 / 身份证键盘 -->
      <view v-else class="m-keyboard__grid">
        <view
          v-for="(key, idx) in keys"
          :key="idx"
          :class="['m-keyboard__key', { 'm-keyboard__key--fn': key === extraKey || key === 'DEL' }]"
          hover-class="m-keyboard__key--hover"
          :hover-stay-time="60"
          @click="onKeyTap(key)"
        >
          <m-icon v-if="key === 'DEL'" name="delete" size="38rpx" color="var(--m-text-color-primary)" />
          <text v-else>{{ key }}</text>
        </view>
      </view>
    </view>
  </m-popup>
</template>

<script lang="ts">
export default {
  name: 'MKeyboard',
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

export type MKeyboardMode = 'number' | 'digit' | 'idcard' | 'plate';

export interface MKeyboardProps {
  show?: boolean;
  title?: string;
  mode?: MKeyboardMode;
  value?: string;
  random?: boolean;
  overlay?: boolean;
  confirmText?: string;
}

const PROVINCE_ROWS = [
  ['京', '津', '沪', '渝', '冀', '豫', '云', '辽', '黑', '湘'],
  ['皖', '鲁', '新', '苏', '浙', '赣', '鄂', '桂', '甘', '晋'],
  ['蒙', '陕', '吉', '闽', '贵', '粤', '川', '青', '藏', '琼'],
  ['SWITCH', '宁', '港', '澳', '使', '领', '学', '警', 'DEL'],
];

const ALPHA_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'P', 'A', 'S'],
  ['D', 'F', 'G', 'H', 'J', 'K', 'L', 'Z', 'X', 'C'],
  ['SWITCH', 'V', 'B', 'N', 'M', 'DEL'],
];

const props = withDefaults(defineProps<MKeyboardProps>(), {
  show: false,
  title: '',
  mode: 'number',
  value: undefined,
  random: false,
  overlay: false,
  confirmText: '完成',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  input: [key: string];
  delete: [];
  confirm: [];
  close: [];
}>();

const digits = ref<string[]>(['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']);
const plateTab = ref<'province' | 'alpha'>('province');
const internalPlateValue = ref('');
const plateValue = computed(() => props.value ?? internalPlateValue.value);

const resolvedTitle = computed(() => {
  if (props.title) return props.title;
  return props.mode === 'plate' ? '车牌号键盘' : '安全数字键盘';
});

function shuffleDigits() {
  const arr = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  if (props.random) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  digits.value = arr;
}

watch(
  () => props.show,
  (val) => {
    if (val) {
      shuffleDigits();
      if (props.mode === 'plate') {
        plateTab.value = plateValue.value.length > 0 ? 'alpha' : 'province';
      }
    }
  },
  { immediate: true }
);

watch(
  () => props.value,
  (val) => {
    if (props.mode !== 'plate') return;
    internalPlateValue.value = val ?? '';
    plateTab.value = (val ?? '').length === 0 ? 'province' : 'alpha';
  }
);

const extraKey = computed(() => {
  if (props.mode === 'digit') return '.';
  if (props.mode === 'idcard') return 'X';
  return '';
});

const keys = computed(() => [...digits.value.slice(0, 9), extraKey.value, digits.value[9], 'DEL']);
const plateRows = computed(() => (plateTab.value === 'province' ? PROVINCE_ROWS : ALPHA_ROWS));

function onKeyTap(key: string) {
  if (!key) return;
  if (key === 'DEL') {
    emit('delete');
    return;
  }
  emit('input', key);
}

function onPlateKeyTap(key: string) {
  if (key === 'SWITCH') {
    plateTab.value = plateTab.value === 'province' ? 'alpha' : 'province';
    return;
  }
  if (key === 'DEL') {
    internalPlateValue.value = plateValue.value.slice(0, -1);
    if (!internalPlateValue.value) plateTab.value = 'province';
    emit('delete');
    return;
  }
  internalPlateValue.value = plateValue.value + key;
  emit('input', key);
  if (plateTab.value === 'province') {
    plateTab.value = 'alpha';
  }
}

function onVisibleChange(visible: boolean) {
  emit('update:show', visible);
  if (!visible) emit('close');
}

function onConfirm() {
  emit('update:show', false);
  emit('confirm');
}
</script>

<style lang="scss">
.m-keyboard {
  background-color: var(--m-bg-color-page);
  color: var(--m-text-color-primary);

  &__header {
    height: 84rpx;
    padding: 0 32rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: var(--m-bg-color-container);
    border-bottom: 1rpx solid var(--m-border-level-1-color);
  }

  &__title {
    font-size: 26rpx;
    color: var(--m-text-color-secondary);
  }

  &__done {
    font-size: 28rpx;
    font-weight: 600;
    color: var(--m-primary-color);
    padding: 8rpx;
  }

  &__grid {
    padding: 16rpx;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14rpx;
  }

  &__key {
    height: 96rpx;
    border-radius: var(--m-radius-default);
    background-color: var(--m-bg-color-container);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 38rpx;
    font-weight: 600;
    box-shadow: 0 2rpx 0 var(--m-border-level-1-color);

    &--fn {
      background-color: var(--m-bg-color-secondarycontainer);
      font-size: 32rpx;
    }

    &--hover {
      background-color: var(--m-bg-color-component);
    }
  }

  &__plate {
    padding: 16rpx 10rpx 20rpx;
    display: flex;
    flex-direction: column;
    gap: 14rpx;
  }

  &__plate-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
  }

  &__plate-key {
    flex: 1;
    min-width: 0;
    height: 82rpx;
    border-radius: 12rpx;
    background-color: var(--m-bg-color-container);
    box-shadow: 0 2rpx 0 var(--m-border-level-1-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30rpx;
    font-weight: 600;

    &--fn {
      background-color: var(--m-bg-color-secondarycontainer);
      font-size: 26rpx;
    }

    &--wide {
      flex: 1.5;
    }
  }
}
</style>
