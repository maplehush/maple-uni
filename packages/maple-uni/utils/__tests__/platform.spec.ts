import { afterEach, describe, expect, it, vi } from 'vitest';
import { copyText, getAllRect, getNavMetrics, getRect, vibrate } from '../platform';

afterEach(() => vi.unstubAllGlobals());

describe('平台工具降级与节点测量', () => {
  it('无平台环境时返回默认值', async () => {
    vi.stubGlobal('uni', undefined);
    expect(getNavMetrics(true).windowWidth).toBe(375);
    expect(await getRect('.node')).toBeNull();
    expect(await getAllRect('.node')).toEqual([]);
    expect(await copyText('hello')).toBe(false);
    expect(() => vibrate()).not.toThrow();
  });

  it('窗口及胶囊尺寸支持刷新和缓存', () => {
    const getWindowInfo = vi.fn(() => ({
      statusBarHeight: 0,
      windowWidth: 390,
      screenHeight: 844,
      safeArea: { bottom: 810 },
    }));
    vi.stubGlobal('uni', {
      getWindowInfo,
      getMenuButtonBoundingClientRect: () => ({ top: 6, height: 32, width: 87, left: 290 }),
    });
    const metrics = getNavMetrics(true);
    expect(metrics.statusBarHeight).toBe(0);
    expect(metrics.safeAreaBottom).toBe(34);
    expect(metrics.navBarHeight).toBe(44);
    expect(getNavMetrics()).toBe(metrics);
    expect(getWindowInfo).toHaveBeenCalledTimes(1);
  });

  it('平台 API 同步抛错时静默降级', async () => {
    const fail = () => {
      throw new Error('unavailable');
    };
    vi.stubGlobal('uni', {
      getWindowInfo: fail,
      createSelectorQuery: fail,
      setClipboardData: fail,
      vibrateShort: fail,
    });
    expect(getNavMetrics(true).windowWidth).toBe(375);
    expect(await getRect('.node')).toBeNull();
    expect(await getAllRect('.node')).toEqual([]);
    expect(await copyText('hello')).toBe(false);
    expect(() => vibrate()).not.toThrow();
  });

  it('查询绑定实例并解析单节点及多节点结果', async () => {
    const rect = { left: 0, right: 10, top: 0, bottom: 20, width: 10, height: 20 };
    const query = {
      in: vi.fn(() => query),
      select: vi.fn(() => query),
      selectAll: vi.fn(() => query),
      boundingClientRect: (cb: (value: unknown) => void) => {
        cb([rect]);
        return query;
      },
      exec: vi.fn(),
    };
    vi.stubGlobal('uni', { createSelectorQuery: () => query });
    const instance = {};
    expect(await getRect('.node', instance)).toEqual(rect);
    expect(query.in).toHaveBeenCalledWith(instance);
    expect(await getAllRect('.node')).toEqual([rect]);
  });

  it('剪贴板回调返回成功与失败', async () => {
    const setClipboardData = vi.fn(({ success }: { success: () => void }) => success());
    vi.stubGlobal('uni', { setClipboardData });
    expect(await copyText('hello')).toBe(true);
    expect(setClipboardData).toHaveBeenCalledWith(expect.objectContaining({ data: 'hello', showToast: false }));
    vi.stubGlobal('uni', { setClipboardData: ({ fail }: { fail: () => void }) => fail() });
    expect(await copyText('hello')).toBe(false);
  });
});
