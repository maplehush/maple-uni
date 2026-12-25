export interface MNavMetrics {
  platform: 'mp-weixin' | 'mp-alipay' | 'other';
  statusBarHeight: number;
  navBarHeight: number;
  totalHeight: number;
  capsuleHeight: number;
  capsuleRightGap: number;
  windowWidth: number;
  safeAreaBottom: number;
}

const FALLBACK_METRICS: MNavMetrics = {
  platform: 'other',
  statusBarHeight: 20,
  navBarHeight: 44,
  totalHeight: 64,
  capsuleHeight: 32,
  capsuleRightGap: 96,
  windowWidth: 375,
  safeAreaBottom: 0,
};

let cachedMetrics: MNavMetrics | null = null;

export function getNavMetrics(forceRefresh = false): MNavMetrics {
  if (cachedMetrics && !forceRefresh) return cachedMetrics;

  const result: MNavMetrics = { ...FALLBACK_METRICS };

  try {
    const win = typeof uni.getWindowInfo === 'function' ? uni.getWindowInfo() : null;
    if (win) {
      result.statusBarHeight = win.statusBarHeight ?? result.statusBarHeight;
      result.windowWidth = win.windowWidth || result.windowWidth;
      if (win.safeArea && typeof win.screenHeight === 'number') {
        result.safeAreaBottom = Math.max(0, win.screenHeight - win.safeArea.bottom);
      }
    }

    // #ifdef MP-WEIXIN
    result.platform = 'mp-weixin';
    if (typeof uni.getMenuButtonBoundingClientRect === 'function') {
      const rect = uni.getMenuButtonBoundingClientRect();
      if (rect && rect.height > 0) {
        const gap = Math.max(4, rect.top - result.statusBarHeight);
        result.capsuleHeight = rect.height;
        result.navBarHeight = rect.height + gap * 2;
        result.capsuleRightGap = Math.max(88, result.windowWidth - rect.left + 8);
      }
    }
    // #endif

    // #ifdef MP-ALIPAY
    result.platform = 'mp-alipay';
    const alipayWin = win as (typeof win & { titleBarHeight?: number }) | null;
    result.navBarHeight = alipayWin?.titleBarHeight && alipayWin.titleBarHeight > 0 ? alipayWin.titleBarHeight : 44;
    result.capsuleHeight = 30;
    result.capsuleRightGap = 92;
    // #endif

    result.totalHeight = result.statusBarHeight + result.navBarHeight;
  } catch {
    return FALLBACK_METRICS;
  }

  cachedMetrics = result;
  return result;
}
