export interface DebouncedFunction<TArgs extends unknown[]> {
  (...args: TArgs): void;
  cancel: () => void;
  flush: () => void;
}

export interface DebounceOptions {
  immediate?: boolean;
}

export function debounce<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  wait = 300,
  options: DebounceOptions = {}
): DebouncedFunction<TArgs> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: TArgs | null = null;

  const invoke = () => {
    if (lastArgs) {
      const args = lastArgs;
      lastArgs = null;
      fn(...args);
    }
  };

  const cancel = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    lastArgs = null;
  };

  const flush = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
      invoke();
    }
  };

  const debounced = (...args: TArgs) => {
    lastArgs = args;
    const callNow = Boolean(options.immediate) && timer === null;

    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      if (!options.immediate) invoke();
    }, wait);

    if (callNow) invoke();
  };

  debounced.cancel = cancel;
  debounced.flush = flush;
  return debounced;
}

export interface ThrottledFunction<TArgs extends unknown[]> {
  (...args: TArgs): void;
  cancel: () => void;
  flush: () => void;
}

export function throttle<TArgs extends unknown[]>(fn: (...args: TArgs) => void, wait = 300): ThrottledFunction<TArgs> {
  let lastTime: number | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: TArgs | null = null;

  const invoke = () => {
    if (!lastArgs) return;
    const args = lastArgs;
    lastArgs = null;
    lastTime = Date.now();
    fn(...args);
  };
  const flush = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
      invoke();
    }
  };
  const cancel = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    lastTime = null;
    lastArgs = null;
  };
  const throttled = (...args: TArgs) => {
    lastArgs = args;
    const remaining = lastTime === null ? 0 : wait - (Date.now() - lastTime);
    if (remaining <= 0) {
      if (timer !== null) clearTimeout(timer);
      timer = null;
      invoke();
    } else if (timer === null) {
      timer = setTimeout(() => {
        timer = null;
        invoke();
      }, remaining);
    }
  };
  throttled.cancel = cancel;
  throttled.flush = flush;
  return throttled;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, Math.max(0, ms));
  });
}
