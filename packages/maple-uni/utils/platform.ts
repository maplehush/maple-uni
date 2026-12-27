export interface NavMetrics {
  statusBarHeight: number;
  navBarHeight: number;
  totalHeight: number;
  capsuleTop: number;
  capsuleHeight: number;
  capsuleWidth: number;
  capsuleRightGap: number;
  windowWidth: number;
  safeAreaBottom: number;
}

export interface NodeRect {
  id?: string;
  dataset?: Record<string, unknown>;
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
}

let cachedMetrics: NavMetrics | null = null;

/** 获取状态栏、自定义导航栏与右上角胶囊几何尺寸（兼容微信/支付宝） */
export function getNavMetrics(forceRefresh = false): NavMetrics {
  if (cachedMetrics && !forceRefresh) return cachedMetrics;

  let win: ReturnType<typeof uni.getWindowInfo> | null = null;
  try {
    if (typeof uni !== 'undefined' && typeof uni.getWindowInfo === 'function') {
      win = uni.getWindowInfo();
    }
  } catch {
    // 无平台 API 或获取失败时使用默认尺寸。
  }

  const statusBarHeight = win?.statusBarHeight ?? 20;
  const windowWidth = win?.windowWidth || 375;
  const screenHeight = win?.screenHeight || 667;
  const safeAreaBottom = win?.safeArea ? Math.max(0, screenHeight - win.safeArea.bottom) : 0;

  let capsuleTop = statusBarHeight + 6;
  let capsuleHeight = 32;
  let capsuleWidth = 87;
  let capsuleLeft = windowWidth - 94;

  try {
    if (typeof uni !== 'undefined' && typeof uni.getMenuButtonBoundingClientRect === 'function') {
      const rect = uni.getMenuButtonBoundingClientRect();
      if (rect && rect.height > 0) {
        capsuleTop = rect.top;
        capsuleHeight = rect.height;
        capsuleWidth = rect.width;
        capsuleLeft = rect.left;
      }
    }
  } catch {
    // 支付宝部分机型或非小程序环境兜底使用默认几何值
  }

  const verticalGap = Math.max(4, capsuleTop - statusBarHeight);
  const navBarHeight = capsuleHeight + verticalGap * 2;
  const capsuleRightGap = Math.max(96, windowWidth - capsuleLeft + 8);

  cachedMetrics = {
    statusBarHeight,
    navBarHeight,
    totalHeight: statusBarHeight + navBarHeight,
    capsuleTop,
    capsuleHeight,
    capsuleWidth,
    capsuleRightGap,
    windowWidth,
    safeAreaBottom,
  };

  return cachedMetrics;
}

/** 测量单个节点位置与宽高 */
export function getRect(selector: string, instance?: unknown): Promise<NodeRect | null> {
  return new Promise((resolve) => {
    try {
      if (typeof uni === 'undefined' || typeof uni.createSelectorQuery !== 'function') {
        resolve(null);
        return;
      }

      const query = instance ? uni.createSelectorQuery().in(instance) : uni.createSelectorQuery();
      query
        .select(selector)
        .boundingClientRect((res) => {
          const rect = Array.isArray(res) ? res[0] : res;
          resolve((rect as NodeRect) || null);
        })
        .exec();
    } catch {
      resolve(null);
    }
  });
}

/** 测量匹配选择器的全部节点位置与宽高 */
export function getAllRect(selector: string, instance?: unknown): Promise<NodeRect[]> {
  return new Promise((resolve) => {
    try {
      if (typeof uni === 'undefined' || typeof uni.createSelectorQuery !== 'function') {
        resolve([]);
        return;
      }

      const query = instance ? uni.createSelectorQuery().in(instance) : uni.createSelectorQuery();
      query
        .selectAll(selector)
        .boundingClientRect((res) => {
          resolve(Array.isArray(res) ? (res as NodeRect[]) : []);
        })
        .exec();
    } catch {
      resolve([]);
    }
  });
}

/** 双端统一轻震动（不支持设备或开发者工具自动静默忽略） */
export function vibrate(type: 'light' | 'medium' | 'heavy' = 'light'): void {
  try {
    if (typeof uni !== 'undefined' && typeof uni.vibrateShort === 'function') {
      uni.vibrateShort({
        type,
        fail: () => {
          // 忽略不支持震动的机型报错
        },
      } as UniApp.VibrateShortOptions);
    }
  } catch {
    // ignore
  }
}

export interface CopyTextOptions {
  /** 是否显示系统默认提示，默认 false（推荐由业务自行结合 m-toast 反馈） */
  showToast?: boolean;
}

/** 统一剪贴板复制，返回是否复制成功 */
export function copyText(text: string, options: CopyTextOptions = {}): Promise<boolean> {
  const { showToast = false } = options;

  return new Promise((resolve) => {
    try {
      if (typeof uni === 'undefined' || typeof uni.setClipboardData !== 'function') {
        resolve(false);
        return;
      }

      uni.setClipboardData({
        data: text,
        showToast,
        success: () => resolve(true),
        fail: () => resolve(false),
      });
    } catch {
      resolve(false);
    }
  });
}
