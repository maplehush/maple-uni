import { nextTick, onBeforeUnmount, ref, type Ref } from 'vue';

export function useNativeInputActions(value: Ref<string>) {
  const inputMounted = ref(true);
  const actionTouching = ref(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  function endActionTouch() {
    clearTimeout(timer);
    timer = undefined;
    actionTouching.value = false;
  }

  function onActionTouchStart() {
    endActionTouch();
    actionTouching.value = true;
    timer = setTimeout(endActionTouch, 220);
  }

  async function clearNativeValue() {
    endActionTouch();
    value.value = '';
    // 先让受控父组件回写，保留受控模式下的值决策。
    await nextTick();
    if (value.value !== '' || !inputMounted.value) return;
    // 原生输入框可能保留选区或组合输入，重建节点可丢弃这些内部状态。
    inputMounted.value = false;
    await nextTick();
    inputMounted.value = true;
  }

  onBeforeUnmount(endActionTouch);

  return { inputMounted, actionTouching, onActionTouchStart, endActionTouch, clearNativeValue };
}
