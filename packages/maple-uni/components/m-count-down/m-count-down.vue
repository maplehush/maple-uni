<template>
  <view :class="['m-count-down', `m-count-down--${theme}`, customClass]" :style="mergedStyle">
    <slot :time-data="timeData">
      <template v-if="theme === 'default'">
        <text class="m-count-down__plain">{{ formattedText }}</text>
      </template>

      <view v-else class="m-count-down__blocks">
        <template v-if="showDays">
          <text class="m-count-down__block">{{ pad(timeData.days) }}</text>
          <text class="m-count-down__sep">天</text>
        </template>
        <text class="m-count-down__block">{{ pad(timeData.hours) }}</text>
        <text class="m-count-down__sep">:</text>
        <text class="m-count-down__block">{{ pad(timeData.minutes) }}</text>
        <text class="m-count-down__sep">:</text>
        <text class="m-count-down__block">{{ pad(timeData.seconds) }}</text>
        <template v-if="millisecond">
          <text class="m-count-down__sep">.</text>
          <text class="m-count-down__block">{{ pad(timeData.milliseconds, 3) }}</text>
        </template>
      </view>
    </slot>
  </view>
</template>

<script lang="ts">
export default {
  name: 'MCountDown',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { styleToString } from '../../common/utils/unit';

export type MCountDownTheme = 'default' | 'square' | 'round';

export interface MCountDownTimeData {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
}

export interface MCountDownExpose {
  start: () => void;
  pause: () => void;
  reset: (nextTime?: number) => void;
}

export interface MCountDownProps {
  time?: number;
  format?: string;
  autoStart?: boolean;
  millisecond?: boolean;
  theme?: MCountDownTheme;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MCountDownProps>(), {
  time: 0,
  format: 'HH:mm:ss',
  autoStart: true,
  millisecond: false,
  theme: 'default',
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  change: [timeData: MCountDownTimeData];
  finish: [];
}>();

const remain = ref(Math.max(0, props.time));
let endAt = 0;
let counting = false;
let timer: ReturnType<typeof setTimeout> | null = null;

const pad = (n: number, len = 2) => String(n).padStart(len, '0');

const timeData = computed<MCountDownTimeData>(() => {
  const ms = Math.max(0, remain.value);
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;
  return { days, hours, minutes, seconds, milliseconds };
});

const showDays = computed(() => props.format.includes('DD') || timeData.value.days > 0);

const formattedText = computed(() => {
  const t = timeData.value;
  let fmt = props.format;
  const hasDays = fmt.includes('DD');
  if (hasDays) {
    fmt = fmt.replace('DD', pad(t.days));
  }
  const totalHours = hasDays ? t.hours : t.hours + t.days * 24;
  fmt = fmt
    .replace('HH', pad(totalHours))
    .replace('mm', pad(t.minutes))
    .replace('ss', pad(t.seconds))
    .replace('SSS', pad(t.milliseconds, 3))
    .replace('SS', pad(Math.floor(t.milliseconds / 10), 2));
  return fmt;
});

function clearTimer() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
}

function tick() {
  if (!counting) return;
  const nextRemain = Math.max(0, endAt - Date.now());
  remain.value = nextRemain;
  emit('change', timeData.value);

  if (nextRemain <= 0) {
    pause();
    emit('finish');
    return;
  }

  const interval = props.millisecond ? 33 : 200;
  timer = setTimeout(tick, interval);
}

function start() {
  if (counting || remain.value <= 0) return;
  counting = true;
  endAt = Date.now() + remain.value;
  tick();
}

function pause() {
  if (counting) remain.value = Math.max(0, endAt - Date.now());
  counting = false;
  clearTimer();
}

function reset(nextTime?: number) {
  pause();
  remain.value = Math.max(0, nextTime ?? props.time);
  if (props.autoStart && remain.value > 0) {
    start();
  }
}

watch(
  () => props.time,
  () => {
    reset();
  }
);

onMounted(() => {
  if (props.autoStart && remain.value > 0) {
    start();
  }
});

onBeforeUnmount(pause);

defineExpose<MCountDownExpose>({ start, pause, reset });
const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-count-down {
  display: inline-flex;
  align-items: center;
  font-variant-numeric: tabular-nums;

  &__plain {
    font-size: 32rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__blocks {
    display: inline-flex;
    align-items: center;
    gap: 8rpx;
  }

  &__block {
    min-width: 48rpx;
    height: 48rpx;
    padding: 0 10rpx;
    border-radius: 10rpx;
    background-color: var(--m-primary-color);
    color: #fff;
    font-size: 24rpx;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  &--round &__block {
    min-width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
  }

  &__sep {
    font-size: 24rpx;
    font-weight: 700;
    color: var(--m-text-color-secondary);
  }
}

:host {
  display: inline-flex;
}
</style>
