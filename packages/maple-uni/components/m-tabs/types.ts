import type { CSSProperties } from 'vue';

export type MTabValue = string | number;

export interface MTabOption {
  label: string;
  value: MTabValue;
  badge?: string | number;
  dot?: boolean;
  disabled?: boolean;
}

export interface MTabsProps {
  modelValue?: MTabValue;
  options?: MTabOption[];
  variant?: 'line' | 'pill';
  scrollable?: boolean;
  bordered?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
