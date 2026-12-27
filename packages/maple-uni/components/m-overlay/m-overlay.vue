<template>
  <root-portal v-if="portalMounted" :enable="true">
    <m-transition
      :show="innerShow"
      name="fade"
      :duration="duration"
      :custom-class="overlayClasses"
      :custom-style="overlayStyle"
      @click="onClick"
      @after-leave="onAfterLeave"
    >
      <view class="m-overlay__inner" @touchmove.stop.prevent="noop">
        <slot />
      </view>
    </m-transition>
  </root-portal>
</template>

<script lang="ts">
export default {
  name: 'MOverlay',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import { computed, type CSSProperties, nextTick, ref, watch } from 'vue';
import { usePortalTheme } from '../../common/composables/usePortalTheme';
import { styleToString } from '../../common/utils/unit';
import MTransition from '../m-transition/m-transition.vue';

export interface MOverlayProps {
  show?: boolean;
  zIndex?: number;
  duration?: number;
  blur?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

const props = withDefaults(defineProps<MOverlayProps>(), {
  show: false,
  zIndex: 1000,
  duration: 240,
  blur: false,
  customClass: '',
  customStyle: '',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  click: [];
}>();

const portalTheme = usePortalTheme();
const portalMounted = ref(props.show);
const innerShow = ref(props.show);

watch(
  () => props.show,
  (val) => {
    if (val) {
      portalMounted.value = true;
      nextTick(() => {
        innerShow.value = true;
      });
    } else {
      innerShow.value = false;
    }
  }
);

function onAfterLeave() {
  if (!props.show) portalMounted.value = false;
}

function onClick() {
  emit('click');
}

function noop() {
  // 锁滚动
}

const overlayClasses = computed(() => {
  const list = ['m-overlay', `m-theme-${portalTheme.theme}`];
  if (props.blur) list.push('m-overlay--blur');
  if (props.customClass) list.push(props.customClass);
  return list.join(' ');
});

const overlayStyle = computed(() => {
  const extra = styleToString(props.customStyle);
  return `z-index: ${props.zIndex}; ${portalTheme.varsStyle} ${extra}`.trim();
});
</script>

<style lang="scss">
.m-overlay {
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 52%);

  &--blur {
    backdrop-filter: blur(6px);
  }

  &__inner {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
