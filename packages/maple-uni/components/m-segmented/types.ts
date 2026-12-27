import type { CSSProperties } from 'vue';

export type MSegmentedValue = string | number;
export type MSegmentedVariant = 'card' | 'primary';

export interface MSegmentedOption {
  label: string;
  value: MSegmentedValue;
  disabled?: boolean;
}

export interface MSegmentedProps {
  modelValue?: MSegmentedValue;
  options?: MSegmentedOption[];
  size?: 'small' | 'medium' | 'large';
  variant?: MSegmentedVariant;
  block?: boolean;
  disabled?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
