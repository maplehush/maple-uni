import { getCurrentInstance, onScopeDispose, ref, watch, type Ref } from 'vue';
import { debounce, type DebouncedFunction, type DebounceOptions } from './function';
import { getAllRect, getRect, type NodeRect } from './platform';

// 对外透出组件库已有的高频 Composables（路径按仓库实际位置微调）
export { useCountdown } from '../common/composables/useCountdown';
export { usePagingList } from '../common/composables/usePagingList';
export { useVModel } from '../common/composables/useVModel';

/** 在 <script setup> 中自动绑定当前组件实例的节点测量工具 */
export function useRect() {
  const instance = getCurrentInstance();
  const proxy = instance?.proxy;

  return {
    getRect: (selector: string): Promise<NodeRect | null> => getRect(selector, proxy),
    getAllRect: (selector: string): Promise<NodeRect[]> => getAllRect(selector, proxy),
  };
}

export interface UseStorageOptions {
  /** 过期时间（毫秒），不传则永久有效 */
  ttl?: number;
}

interface StorageEnvelope<T> {
  value: T;
  expireAt?: number;
}

function readStorage<T>(key: string, defaultValue: T): T {
  try {
    if (typeof uni === 'undefined' || typeof uni.getStorageSync !== 'function') {
      return defaultValue;
    }
    const raw = uni.getStorageSync(key) as unknown;
    if (raw === '' || raw === undefined || raw === null) return defaultValue;

    if (typeof raw === 'object' && raw !== null && 'value' in raw) {
      const env = raw as StorageEnvelope<T>;
      if (typeof env.expireAt === 'number' && Date.now() >= env.expireAt) {
        uni.removeStorageSync(key);
        return defaultValue;
      }
      return env.value;
    }
    return raw as T;
  } catch {
    return defaultValue;
  }
}

function writeStorage<T>(key: string, value: T, ttl?: number): void {
  try {
    if (typeof uni === 'undefined' || typeof uni.setStorageSync !== 'function') return;
    const payload: StorageEnvelope<T> = {
      value,
      ...(typeof ttl === 'number' && ttl > 0 ? { expireAt: Date.now() + ttl } : {}),
    };
    uni.setStorageSync(key, payload);
  } catch {
    // 忽略容量上限或隐私受限异常
  }
}

/** 带泛型与可选 TTL 过期的响应式本地存储 */
export function useStorage<T>(
  key: string,
  defaultValue: T,
  options: UseStorageOptions = {}
): {
  data: Ref<T>;
  remove: () => void;
} {
  const data = ref(readStorage<T>(key, defaultValue)) as Ref<T>;

  let removing = false;
  watch(
    data,
    (next) => {
      if (!removing) writeStorage(key, next, options.ttl);
    },
    { deep: true, flush: 'sync' }
  );

  const remove = () => {
    removing = true;
    data.value = defaultValue;
    removing = false;
    try {
      if (typeof uni !== 'undefined' && typeof uni.removeStorageSync === 'function') {
        uni.removeStorageSync(key);
      }
    } catch {
      // ignore
    }
  };

  return { data, remove };
}

/** 随组件/作用域销毁自动取消定时器的防抖函数 */
export function useDebounceFn<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  wait = 300,
  options?: DebounceOptions
): DebouncedFunction<TArgs> {
  const debounced = debounce(fn, wait, options);
  onScopeDispose(() => {
    debounced.cancel();
  });
  return debounced;
}
