import { effectScope, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useDebounceFn, useStorage } from '../composables';

describe('maple-uni/utils · Composables 单测', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('useDebounceFn 在作用域销毁时自动取消残留定时器', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const scope = effectScope();

    scope.run(() => {
      const debounced = useDebounceFn(fn, 200);
      debounced('hello');
    });

    scope.stop();
    vi.advanceTimersByTime(300);
    expect(fn).not.toHaveBeenCalled();
  });

  it('useStorage 支持读取、写入与 TTL 过期清理', async () => {
    vi.useFakeTimers();
    const store = new Map<string, unknown>();

    vi.stubGlobal('uni', {
      getStorageSync: (k: string) => store.get(k),
      setStorageSync: (k: string, v: unknown) => store.set(k, v),
      removeStorageSync: (k: string) => store.delete(k),
    });

    const scope = effectScope();
    scope.run(() => {
      const { data } = useStorage('token', '', { ttl: 1000 });
      data.value = 'abc123';
    });

    await Promise.resolve();
    expect(store.has('token')).toBe(true);

    // 推进超过 TTL 后重新读取应自动回退默认值并清除过期键
    vi.advanceTimersByTime(1500);
    const expiredScope = effectScope();
    let readVal = '';
    expiredScope.run(() => {
      const { data } = useStorage('token', 'fallback', { ttl: 1000 });
      readVal = data.value;
    });

    expect(readVal).toBe('fallback');
    expect(store.has('token')).toBe(false);
    scope.stop();
    expiredScope.stop();
  });
  it('remove 重置状态后不重新写入存储', async () => {
    const store = new Map<string, unknown>([['key', { value: 'saved' }]]);
    vi.stubGlobal('uni', {
      getStorageSync: (k: string) => store.get(k),
      setStorageSync: (k: string, v: unknown) => store.set(k, v),
      removeStorageSync: (k: string) => store.delete(k),
    });
    const scope = effectScope();
    const storage = scope.run(() => useStorage('key', 'default'))!;
    storage.remove();
    await nextTick();
    expect(storage.data.value).toBe('default');
    expect(store.has('key')).toBe(false);
    scope.stop();
  });
});
