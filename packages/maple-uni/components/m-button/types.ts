import type { CSSProperties } from 'vue';

export type MButtonColor = 'primary' | 'default' | 'danger' | 'success' | 'warning';
export type MButtonVariant = 'solid' | 'outlined' | 'dashed' | 'light' | 'text';
export type MButtonSize = 'small' | 'medium' | 'large';
export type MButtonShape = 'round' | 'rectangle' | 'circle';

export interface MButtonProps {
  color?: MButtonColor;
  variant?: MButtonVariant;
  size?: MButtonSize;
  shape?: MButtonShape;
  block?: boolean;
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  openType?: string;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
