import { onBeforeUnmount } from 'vue';
export function useDemoTimers() {
  const timers = new Set<ReturnType<typeof setTimeout>>();
  function later(callback: () => void, delay: number) {
    const timer = setTimeout(() => {
      timers.delete(timer);
      callback();
    }, delay);
    timers.add(timer);
    return timer;
  }
  function clearAll() {
    for (const timer of timers) clearTimeout(timer);
    timers.clear();
  }
  onBeforeUnmount(clearAll);
  return { later, clearAll };
}
