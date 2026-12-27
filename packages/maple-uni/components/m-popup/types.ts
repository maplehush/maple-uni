import type { CSSProperties } from 'vue';

export type MPopupPlacement = 'top' | 'bottom' | 'left' | 'right' | 'center';
export type MPopupCloseBtnPosition = 'top-right' | 'bottom-center';

export interface MPopupProps {
  show?: boolean;
  placement?: MPopupPlacement;
  overlay?: boolean;
  overlayBlur?: boolean;
  closeOnOverlayClick?: boolean;
  round?: boolean;
  transparent?: boolean;
  showHandle?: boolean;
  closable?: boolean;
  closeBtnPosition?: MPopupCloseBtnPosition;
  zIndex?: number;
  duration?: number;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
