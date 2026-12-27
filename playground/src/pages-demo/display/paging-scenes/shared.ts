import type { UsePagingListParams, UsePagingListResult } from 'maple-uni';

export interface SceneItem {
  id: number;
  title: string;
  tag: string;
}

export function makeSceneItems(page: number, pageSize: number, label = '分页列表'): SceneItem[] {
  const start = (page - 1) * pageSize;
  return Array.from({ length: pageSize }, (_, index) => ({
    id: start + index + 1,
    title: `${label}条目 #${start + index + 1}`,
    tag: page === 1 ? '最新' : `第 ${page} 页`,
  }));
}

export async function fetchScenePage(
  { page, pageSize }: UsePagingListParams,
  label = '分页列表'
): Promise<UsePagingListResult<SceneItem>> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    items: makeSceneItems(page, pageSize, label),
    hasMore: page < 3,
    total: pageSize * 3,
    bannerText: `已刷新 ${pageSize} 条最新内容`,
  };
}
