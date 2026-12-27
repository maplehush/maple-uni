import { onBeforeUnmount, ref, type Ref } from 'vue';

export interface UseOptimisticFocusOptions {
  /** 禁用或只读态，为 true 时忽略乐观聚焦 */
  disabled?: () => boolean;
  /** 若原生 @focus 未在规定时间内触发（例如用户按在框上划走页面），自动回收高亮态 */
  fallbackDelay?: number;
}

export interface UseOptimisticFocusReturn {
  focused: Ref<boolean>;
  onTouchStart: () => void;
  onNativeFocus: () => void;
  onNativeBlur: () => void;
  reset: () => void;
}

export function useOptimisticFocus(options: UseOptimisticFocusOptions = {}): UseOptimisticFocusReturn {
  const { disabled, fallbackDelay = 600 } = options;

  const focused = ref(false);
  let nativeFocused = false;
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

  function clearFallback() {
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
  }

  function onTouchStart() {
    if (disabled?.() || nativeFocused) return;
    focused.value = true;
    clearFallback();
    fallbackTimer = setTimeout(() => {
      if (!nativeFocused) {
        focused.value = false;
      }
      fallbackTimer = null;
    }, fallbackDelay);
  }

  function onNativeFocus() {
    clearFallback();
    nativeFocused = true;
    focused.value = true;
  }

  function onNativeBlur() {
    clearFallback();
    nativeFocused = false;
    focused.value = false;
  }

  function reset() {
    clearFallback();
    nativeFocused = false;
    focused.value = false;
  }

  onBeforeUnmount(clearFallback);

  return {
    focused,
    onTouchStart,
    onNativeFocus,
    onNativeBlur,
    reset,
  };
}
