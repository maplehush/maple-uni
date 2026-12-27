import { isPlainObject } from './is';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function shallowClone<T>(source: T): T {
  if (Array.isArray(source)) return [...source] as unknown as T;
  if (source instanceof Date) return new Date(source.getTime()) as unknown as T;
  if (source instanceof RegExp) return new RegExp(source.source, source.flags) as unknown as T;
  if (source instanceof Map) return new Map(source) as unknown as T;
  if (source instanceof Set) return new Set(source) as unknown as T;
  if (isPlainObject(source)) return { ...source };
  return source;
}

export function deepClone<T>(source: T, seen = new WeakMap<object, unknown>()): T {
  if (source === null || typeof source !== 'object') return source;

  if (seen.has(source as object)) {
    return seen.get(source as object) as T;
  }

  if (source instanceof Date) return new Date(source.getTime()) as unknown as T;
  if (source instanceof RegExp) return new RegExp(source.source, source.flags) as unknown as T;

  if (Array.isArray(source)) {
    const arr: unknown[] = [];
    seen.set(source, arr);
    for (let i = 0; i < source.length; i += 1) {
      arr[i] = deepClone(source[i], seen);
    }
    return arr as unknown as T;
  }

  if (source instanceof Map) {
    const map = new Map<unknown, unknown>();
    seen.set(source, map);
    source.forEach((val, key) => {
      map.set(deepClone(key, seen), deepClone(val, seen));
    });
    return map as unknown as T;
  }

  if (source instanceof Set) {
    const set = new Set<unknown>();
    seen.set(source, set);
    source.forEach((val) => {
      set.add(deepClone(val, seen));
    });
    return set as unknown as T;
  }

  if (isPlainObject(source)) {
    const copy: Record<string, unknown> = {};
    seen.set(source, copy);
    for (const key of Object.keys(source)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      copy[key] = deepClone(source[key], seen);
    }
    return copy as T;
  }

  return source;
}

export function deepMerge<T extends Record<string, unknown>>(
  target: T,
  ...sources: Array<Record<string, unknown> | undefined | null>
): T {
  const result = deepClone(target) as Record<string, unknown>;

  for (const source of sources) {
    if (!isPlainObject(source)) continue;
    for (const key of Object.keys(source)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      const srcVal = source[key];
      const dstVal = result[key];
      if (isPlainObject(srcVal) && isPlainObject(dstVal)) {
        result[key] = deepMerge(dstVal, srcVal);
      } else if (srcVal !== undefined) {
        result[key] = deepClone(srcVal);
      }
    }
  }

  return result as T;
}

export function pick<T extends Record<string, unknown>, K extends keyof T>(source: T, keys: readonly K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      out[key] = source[key];
    }
  }
  return out;
}

export function omit<T extends Record<string, unknown>, K extends keyof T>(source: T, keys: readonly K[]): Omit<T, K> {
  const exclude = new Set<PropertyKey>(keys);
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(source)) {
    if (!exclude.has(key)) {
      out[key] = source[key];
    }
  }
  return out as Omit<T, K>;
}
