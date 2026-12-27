import type { CSSProperties } from 'vue';
import type { MLoadMoreStatus } from '../m-load-more/m-load-more.vue';

export type MPagingListMode = 'viewport' | 'embedded' | 'page';
export type MPagingListRefresherVariant = 'detailed' | 'arc' | 'dots';
export type MPagingListRefresherStatus = 'pulling' | 'ready' | 'loading' | 'complete';

export interface MPagingListProps {
  mode?: MPagingListMode;
  height?: string | number;
  headerOffset?: number | string;
  enableBackToTop?: boolean;
  lowerThreshold?: number;
  showScrollbar?: boolean;
  backTop?: boolean;
  backTopThreshold?: number;
  refreshable?: boolean;
  refreshing?: boolean;
  refresherThreshold?: number;
  refresherVariant?: MPagingListRefresherVariant;
  refresherBackground?: string;
  refresherCompleteDelay?: number;
  showCompleteIcon?: boolean;
  showUpdateTime?: boolean;
  pullingText?: string;
  readyText?: string;
  refreshingText?: string;
  completeText?: string;
  refreshBanner?: string;
  haptics?: boolean;
  loadable?: boolean;
  autoLoad?: boolean;
  loadStatus?: MLoadMoreStatus;
  idleText?: string;
  loadingText?: string;
  noMoreText?: string;
  errorText?: string;
  count?: number;
  minCountToShowNoMore?: number;
  error?: boolean;
  skeleton?: boolean;
  empty?: boolean;
  reloading?: boolean;
  emptyPreset?: 'default' | 'network' | 'search';
  emptyDescription?: string;
  errorDescription?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
