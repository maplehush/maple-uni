import { computed, onBeforeUnmount, ref, type Ref } from 'vue';
import type { MLoadMoreStatus } from '../../components/m-load-more/m-load-more.vue';

export interface UsePagingListParams {
  page: number;
  pageSize: number;
}

export interface UsePagingListResult<T> {
  items: T[];
  hasMore?: boolean;
  total?: number;
  bannerText?: string;
}

export interface UsePagingListOptions<T> {
  pageSize?: number;
  initialPage?: number;
  immediate?: boolean;
  /** 首次或刷新后，若总条数小于该值则不展示“已经到底啦” */
  minCountToShowNoMore?: number;
  fetcher: (params: UsePagingListParams) => Promise<UsePagingListResult<T>>;
}

export function usePagingList<T>(options: UsePagingListOptions<T>) {
  const { pageSize = 15, initialPage = 1, immediate = false, minCountToShowNoMore = 0, fetcher } = options;

  const resolvedInitialPage = Math.max(0, Math.floor(initialPage));
  const list = ref<T[]>([]) as Ref<T[]>;
  const pages = ref<T[][]>([]) as Ref<T[][]>;
  const page = ref(resolvedInitialPage);
  const totalCount = ref(0);
  const serverTotal = ref<number | undefined>(undefined);

  const skeleton = ref(false);
  const reloading = ref(false);
  const refreshing = ref(false);
  const loadStatus = ref<MLoadMoreStatus>('idle');
  const firstError = ref(false);
  const refreshBanner = ref('');

  let hasMoreItems = true;
  let initialized = false;
  let failedPage: number | null = null;
  let requestId = 0;
  let disposed = false;
  let busy = false;
  let bannerTimer: ReturnType<typeof setTimeout> | null = null;

  const empty = computed(() => !skeleton.value && !firstError.value && list.value.length === 0);

  function clearBannerTimer() {
    if (bannerTimer) {
      clearTimeout(bannerTimer);
      bannerTimer = null;
    }
  }

  function showBanner(text?: string) {
    clearBannerTimer();
    if (!text) {
      refreshBanner.value = '';
      return;
    }
    refreshBanner.value = text;
    bannerTimer = setTimeout(() => {
      if (!disposed) {
        refreshBanner.value = '';
      }
      bannerTimer = null;
    }, 1500);
  }

  function resolveHasMore(items: T[], total?: number): boolean {
    if (items.length === 0) return false;
    if (typeof total === 'number') {
      return list.value.length < total;
    }
    return items.length >= pageSize;
  }

  function resolveNoMoreStatus(currentCount: number, hasMore: boolean): MLoadMoreStatus {
    if (hasMore) return 'idle';
    if (minCountToShowNoMore > 0 && currentCount < minCountToShowNoMore) {
      return 'idle';
    }
    return currentCount > 0 ? 'nomore' : 'idle';
  }

  async function runFetch(targetPage: number, mode: 'init' | 'refresh' | 'reload' | 'more') {
    if (disposed) return;
    const seq = ++requestId;
    const isFirstPage = targetPage === resolvedInitialPage;
    busy = true;

    skeleton.value = mode === 'init' || (mode === 'reload' && list.value.length === 0);
    reloading.value = mode === 'reload' && list.value.length > 0;
    refreshing.value = mode === 'refresh';
    firstError.value = false;
    if (mode === 'more') {
      loadStatus.value = 'loading';
    } else {
      if (loadStatus.value === 'loading') loadStatus.value = 'idle';
      showBanner('');
    }

    try {
      const res = await fetcher({ page: targetPage, pageSize });
      if (disposed || seq !== requestId) return;

      const items = Array.isArray(res.items) ? res.items : [];
      serverTotal.value = typeof res.total === 'number' ? res.total : undefined;

      if (isFirstPage) {
        pages.value = items.length > 0 ? [items] : [];
        list.value = items;
        page.value = resolvedInitialPage;
        totalCount.value = items.length;
        if (mode === 'refresh') {
          showBanner(res.bannerText || `已更新 ${items.length} 条内容`);
        }
      } else {
        if (items.length > 0) {
          pages.value = [...pages.value, items];
          list.value = [...list.value, ...items];
          totalCount.value = list.value.length;
        }
        page.value = targetPage;
      }

      const hasMore =
        typeof res.hasMore === 'boolean' ? items.length > 0 && res.hasMore : resolveHasMore(items, res.total);
      hasMoreItems = hasMore;
      initialized = true;
      failedPage = null;
      loadStatus.value = resolveNoMoreStatus(totalCount.value, hasMore);
      firstError.value = false;
    } catch {
      if (disposed || seq !== requestId) return;
      failedPage = targetPage;
      if (isFirstPage && list.value.length === 0) {
        firstError.value = true;
        loadStatus.value = 'idle';
      } else if (!isFirstPage) {
        loadStatus.value = 'error';
      }
    } finally {
      if (!disposed && seq === requestId) {
        busy = false;
        skeleton.value = false;
        reloading.value = false;
        refreshing.value = false;
      }
    }
  }

  function init() {
    return runFetch(resolvedInitialPage, 'init');
  }

  function refresh() {
    return runFetch(resolvedInitialPage, 'refresh');
  }

  function reload() {
    return runFetch(resolvedInitialPage, 'reload');
  }

  function loadMore() {
    if (disposed || busy || !hasMoreItems) return Promise.resolve();
    if (skeleton.value || reloading.value || refreshing.value) return Promise.resolve();
    if (loadStatus.value === 'loading' || loadStatus.value === 'nomore' || loadStatus.value === 'error') {
      return Promise.resolve();
    }
    if (!initialized) return runFetch(resolvedInitialPage, 'init');
    return runFetch(page.value + 1, 'more');
  }

  function retry() {
    if (disposed || busy) return Promise.resolve();
    if (firstError.value || !initialized) return runFetch(resolvedInitialPage, 'init');
    if (failedPage !== null) {
      return runFetch(failedPage, failedPage === resolvedInitialPage ? 'reload' : 'more');
    }
    return loadMore();
  }

  function reset() {
    requestId += 1;
    busy = false;
    hasMoreItems = true;
    initialized = false;
    failedPage = null;
    list.value = [];
    pages.value = [];
    page.value = resolvedInitialPage;
    totalCount.value = 0;
    serverTotal.value = undefined;
    skeleton.value = false;
    reloading.value = false;
    refreshing.value = false;
    loadStatus.value = 'idle';
    firstError.value = false;
    showBanner('');
  }

  function dispose() {
    disposed = true;
    requestId += 1;
    busy = false;
    clearBannerTimer();
    list.value = [];
    pages.value = [];
  }

  onBeforeUnmount(dispose);

  if (immediate) {
    void init();
  }

  const pagingProps = computed(() => ({
    refreshing: refreshing.value,
    loadStatus: loadStatus.value,
    skeleton: skeleton.value,
    reloading: reloading.value,
    empty: empty.value,
    error: firstError.value,
    count: totalCount.value,
    refreshBanner: refreshBanner.value,
  }));

  return {
    list,
    pages,
    page,
    totalCount,
    serverTotal,
    total: computed(() => serverTotal.value ?? totalCount.value),
    skeleton,
    reloading,
    refreshing,
    loadStatus,
    empty,
    firstError,
    refreshBanner,
    pagingProps,
    init,
    refresh,
    reload,
    loadMore,
    retry,
    reset,
    dispose,
  };
}
