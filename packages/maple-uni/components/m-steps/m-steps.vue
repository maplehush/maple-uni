<template>
  <view :class="['m-steps', `m-steps--${direction}`, customClass]" :style="mergedStyle">
    <slot />
  </view>
</template>

<script lang="ts">
export default {
  name: 'MSteps',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, provide, ref } from 'vue';
import { styleToString } from '../../common/utils/unit';
import { M_STEPS_KEY, type MStepsDirection, type MStepStatus, type MStepsTheme } from './types';

export interface MStepsProps {
  current?: number;
  direction?: MStepsDirection;
  theme?: MStepsTheme;
  status?: MStepStatus;
  clickable?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MStepsProps>(), {
  current: 0,
  direction: 'horizontal',
  theme: 'default',
  status: 'process',
  clickable: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:current': [index: number];
  change: [index: number];
}>();

const stepIds = ref<string[]>([]);

function registerStep(uid: string) {
  if (!stepIds.value.includes(uid)) {
    stepIds.value.push(uid);
  }
}

function unregisterStep(uid: string) {
  stepIds.value = stepIds.value.filter((id) => id !== uid);
}

function getStepIndex(uid: string): number {
  return stepIds.value.indexOf(uid);
}

function onStepClick(index: number) {
  if (!props.clickable || index < 0) return;
  emit('update:current', index);
  emit('change', index);
}

provide(M_STEPS_KEY, {
  current: computed(() => props.current),
  direction: computed(() => props.direction),
  theme: computed(() => props.theme),
  status: computed(() => props.status),
  clickable: computed(() => props.clickable),
  registerStep,
  unregisterStep,
  getStepIndex,
  onStepClick,
});

const mergedStyle = computed(() => styleToString(props.customStyle));
</script>

<style lang="scss">
.m-steps {
  width: 100%;
  display: flex;

  &--horizontal {
    flex-direction: row;
    align-items: flex-start;
  }

  &--vertical {
    flex-direction: column;
  }
}
</style>
