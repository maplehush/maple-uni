import type { CSSProperties } from 'vue';

export type MTransitionName =
  | 'fade'
  | 'fade-up'
  | 'fade-down'
  | 'zoom'
  | 'dialog-bounce'
  | 'slide-up'
  | 'slide-down'
  | 'slide-left'
  | 'slide-right';

export interface MTransitionProps {
  show?: boolean;
  name?: MTransitionName;
  duration?: number;
  destroyOnClose?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
