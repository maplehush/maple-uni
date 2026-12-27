import type { ComputedRef, CSSProperties, InjectionKey } from 'vue';

export type MTabbarValue = string | number;
export type MTabbarVariant = 'default' | 'floating' | 'glass';

export interface MTabbarItem {
  value: MTabbarValue;
  label: string;
  icon: string;
  badge?: string | number;
  dot?: boolean;
  disabled?: boolean;
}

export interface MTabbarProps {
  modelValue?: MTabbarValue;
  items?: MTabbarItem[];
  variant?: MTabbarVariant;
  activeColor?: string;
  inactiveColor?: string;
  fixed?: boolean;
  placeholder?: boolean;
  safeAreaInsetBottom?: boolean;
  bordered?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}

export interface MTabbarContext {
  modelValue: ComputedRef<MTabbarValue>;
  activeColor: ComputedRef<string>;
  inactiveColor: ComputedRef<string>;
  selectValue: (value: MTabbarValue, item?: MTabbarItem) => void;
}

export const M_TABBAR_KEY: InjectionKey<MTabbarContext> = Symbol('m-tabbar');
