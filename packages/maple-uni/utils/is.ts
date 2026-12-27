export function isDef<T>(val: T): val is NonNullable<T> {
  return val !== undefined && val !== null;
}

export function isPlainObject(val: unknown): val is Record<string, unknown> {
  if (Object.prototype.toString.call(val) !== '[object Object]') return false;
  const proto = Object.getPrototypeOf(val);
  return proto === null || proto === Object.prototype;
}

export function isNumeric(val: unknown): val is number | string {
  if (typeof val === 'number') return Number.isFinite(val);
  if (typeof val === 'string') return val.trim() !== '' && Number.isFinite(Number(val));
  return false;
}

export function isPromise<T = unknown>(val: unknown): val is PromiseLike<T> {
  return (
    (typeof val === 'object' || typeof val === 'function') &&
    val !== null &&
    typeof (val as PromiseLike<T>).then === 'function'
  );
}

export function isEmpty(val: unknown): boolean {
  if (val === null || val === undefined) return true;
  if (typeof val === 'string') return val.trim().length === 0;
  if (Array.isArray(val)) return val.length === 0;
  if (val instanceof Map || val instanceof Set) return val.size === 0;
  if (isPlainObject(val)) return Object.keys(val).length === 0;
  return false;
}

export function isImagePath(val: unknown): val is string {
  if (typeof val !== 'string' || !val) return false;
  return /^(https?:\/\/|\/|data:image\/|\.{1,2}\/)/.test(val);
}

export function clamp(value: number, min: number, max: number): number {
  if (min > max) return Math.min(Math.max(value, max), min);
  return Math.min(Math.max(value, min), max);
}

export function round(value: number, precision = 2): number {
  const factor = 10 ** Math.max(0, Math.floor(precision));
  return Math.round((value + Number.EPSILON) * factor) / factor;
}
