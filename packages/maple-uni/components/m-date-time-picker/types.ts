export type MDateTimeMode = 'date' | 'time' | 'datetime' | 'year-month';

export interface MDateTimePickerProps {
  show?: boolean;
  modelValue?: string;
  mode?: MDateTimeMode;
  title?: string;
  minYear?: number;
  maxYear?: number;
  cancelText?: string;
  confirmText?: string;
}
