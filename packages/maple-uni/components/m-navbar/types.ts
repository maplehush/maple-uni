import type { CSSProperties } from 'vue';

export type MNavbarVariant = 'glass' | 'solid' | 'overlay';
export type MNavbarTitleAlign = 'center' | 'left';
export type MNavbarBackTopTrigger = 'double' | 'single' | 'none';

export interface MNavbarProps {
  title?: string;
  subtitle?: string;
  variant?: MNavbarVariant;
  leftArrow?: boolean;
  leftText?: string;
  leftCapsule?: boolean;
  showHome?: boolean;
  homeUrl?: string;
  titleAlign?: MNavbarTitleAlign;
  fixed?: boolean;
  placeholder?: boolean;
  bordered?: boolean;
  safeAreaInsetTop?: boolean;
  background?: string;
  titleColor?: string;
  backTopTrigger?: MNavbarBackTopTrigger;
  autoBackTop?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
