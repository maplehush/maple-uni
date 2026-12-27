import { onBeforeUnmount, ref } from 'vue';

export function useCountdown(initialSeconds = 59) {
  const seconds = ref(0);
  const running = ref(false);
  let timer: ReturnType<typeof setInterval> | null = null;

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    running.value = false;
  }

  function start(customSeconds?: number) {
    if (running.value) return false;
    stop();
    seconds.value = customSeconds ?? initialSeconds;
    running.value = true;
    timer = setInterval(() => {
      if (seconds.value <= 1) {
        seconds.value = 0;
        stop();
      } else {
        seconds.value -= 1;
      }
    }, 1000);
    return true;
  }

  function reset() {
    stop();
    seconds.value = 0;
  }

  onBeforeUnmount(stop);

  return {
    seconds,
    running,
    start,
    stop,
    reset,
  };
}
