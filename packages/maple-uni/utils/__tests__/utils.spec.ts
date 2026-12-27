import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  addUnit,
  appendQuery,
  buildQuery,
  clamp,
  debounce,
  deepClone,
  deepMerge,
  formatDate,
  formatPrice,
  isEmpty,
  isIdCard,
  isPlateNumber,
  maskIdCard,
  maskName,
  maskPhone,
  omit,
  parseQuery,
  pick,
  pxToRpx,
  round,
  rpxToPx,
  shallowClone,
  styleToString,
  throttle,
} from '../index';

describe('maple-uni/utils · 纯 TS 底座单测', () => {
  afterEach(() => vi.useRealTimers());
  it('deepClone 支持嵌套对象、Date/RegExp/Map/Set 与循环引用', () => {
    const raw: Record<string, unknown> = {
      name: 'maple',
      date: new Date('2026-05-01T00:00:00Z'),
      reg: /abc/gi,
      map: new Map([['k', { v: 1 }]]),
      set: new Set([1, 2]),
      nested: { count: 1 },
    };
    raw.self = raw;

    const cloned = deepClone(raw);
    expect(cloned).not.toBe(raw);
    expect(cloned.self).toBe(cloned);
    expect(cloned.nested).not.toBe(raw.nested);
    expect((cloned.date as Date).getTime()).toBe((raw.date as Date).getTime());
    expect((cloned.reg as RegExp).flags).toBe('gi');
    expect((cloned.map as Map<string, { v: number }>).get('k')).not.toBe(
      (raw.map as Map<string, { v: number }>).get('k')
    );

    const shallow = shallowClone({ a: { b: 1 } });
    expect(shallow.a).toBeDefined();
  });

  it('deepMerge 递归合并且阻断原型污染', () => {
    const malicious = JSON.parse('{"__proto__":{"polluted":true},"a":{"y":2}}');
    const merged = deepMerge({ a: { x: 1 }, b: 10 }, malicious);
    expect(merged).toEqual({ a: { x: 1, y: 2 }, b: 10 });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toEqual({ a: 1, c: 3 });
    expect(omit({ a: 1, b: 2, c: 3 }, ['b'])).toEqual({ a: 1, c: 3 });
  });

  it('debounce 与 throttle 行为与 cancel/flush 正常', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const d = debounce(fn, 200);
    d('a');
    d('b');
    expect(fn).not.toHaveBeenCalled();
    d.flush();
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('b');

    d('c');
    d.cancel();
    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledTimes(1);

    const tFn = vi.fn();
    const t = throttle(tFn, 100);
    t(1);
    t(2);
    expect(tFn).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(100);
    expect(tFn).toHaveBeenCalledTimes(2);
    t.cancel();
    vi.useRealTimers();
  });

  it('throttle 在零时钟下立即执行、尾随最新参数并支持 flush/cancel', () => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
    const fn = vi.fn();
    const t = throttle(fn, 100);
    t(1);
    expect(fn).toHaveBeenLastCalledWith(1);
    t(2);
    t(3);
    t.flush();
    expect(fn).toHaveBeenLastCalledWith(3);
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(2);
    t(4);
    t(5);
    t.cancel();
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(3);
    t(6);
    expect(fn).toHaveBeenLastCalledWith(6);
  });

  it('格式化、脱敏与校验边界准确', () => {
    expect(formatPrice(1299.5, { symbol: '¥' })).toBe('¥1,299.50');
    expect(formatPrice(129950, { fromCents: true })).toBe('1,299.50');
    expect(formatDate(new Date(2026, 4, 8, 9, 5, 3), 'YYYY-MM-DD HH:mm:ss')).toBe('2026-05-08 09:05:03');
    expect(maskPhone('13812345678')).toBe('138****5678');
    expect(maskName('张小明')).toBe('张*明');
    expect(maskIdCard('11010519491231002X')).toBe('110105********002X');

    expect(isIdCard('11010519491231002X')).toBe(true);
    expect(isIdCard('110105194912310021')).toBe(false);
    expect(isPlateNumber('京A88888')).toBe(true);
    expect(isPlateNumber('粤BD12345')).toBe(true);
    expect(isPlateNumber('京A123')).toBe(false);
  });

  it('URL 查询串、样式单位与数值工具正常', () => {
    expect(buildQuery({ id: 'button', page: 1, empty: '' })).toBe('id=button&page=1');
    expect(parseQuery('/pages/index?id=button&__proto__=bad#top')).toEqual({ id: 'button' });
    expect(appendQuery('/pages/index?a=1', { b: 2 })).toBe('/pages/index?a=1&b=2');

    expect(addUnit(24)).toBe('24rpx');
    expect(addUnit('100%')).toBe('100%');
    expect(rpxToPx(750, 375)).toBe(375);
    expect(pxToRpx(375, 375)).toBe(750);
    expect(styleToString({ fontSize: '28rpx', '--m-gap': '12rpx' })).toBe('font-size: 28rpx; --m-gap: 12rpx');
    expect(isEmpty({})).toBe(true);
    expect(clamp(120, 0, 100)).toBe(100);
    expect(round(1.005, 2)).toBe(1.01);
  });
});
