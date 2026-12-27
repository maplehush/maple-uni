import type { CSSProperties } from 'vue';

export type MToastTheme = 'info' | 'success' | 'warning' | 'error' | 'loading' | 'none';
export type MToastPosition = 'top' | 'center';
export type MToastSurface = 'auto' | 'dark' | 'light';
export type MToastDirection = 'row' | 'column';

export interface MToastProps {
  show?: boolean;
  title?: string;
  description?: string;
  theme?: MToastTheme;
  position?: MToastPosition;
  surface?: MToastSurface;
  direction?: MToastDirection;
  forbidClick?: boolean;
  duration?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
