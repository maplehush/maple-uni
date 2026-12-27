import { computed, ref, watch } from 'vue';

export function useVModel<T>(getProp: () => T | undefined, defaultValue: T, onChange: (value: T) => void) {
  const innerValue = ref<T>(getProp() !== undefined ? (getProp() as T) : defaultValue);

  watch(getProp, (val) => {
    if (val !== undefined) {
      innerValue.value = val;
    }
  });

  const state = computed<T>({
    get() {
      const propVal = getProp();
      return propVal !== undefined ? propVal : (innerValue.value as T);
    },
    set(next: T) {
      innerValue.value = next;
      onChange(next);
    },
  });

  return state;
}
