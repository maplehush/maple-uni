import type { CSSProperties } from 'vue';

export type MCalendarType = 'single' | 'range' | 'multiple';
export type MCalendarValue = string | string[];

export interface MCalendarDay {
  date: Date;
  dateStr: string;
  day: number;
  type: 'empty' | 'normal' | 'selected' | 'start' | 'middle' | 'end' | 'start-end' | 'disabled';
  topInfo?: string;
  bottomInfo?: string;
  disabled?: boolean;
  className?: string;
}

export interface MCalendarProps {
  show?: boolean;
  modelValue?: MCalendarValue;
  type?: MCalendarType;
  title?: string;
  poppable?: boolean;
  startText?: string;
  endText?: string;
  minDate?: string | Date;
  maxDate?: string | Date;
  maxRange?: number;
  firstDayOfWeek?: number;
  showConfirm?: boolean;
  confirmText?: string;
  formatter?: (day: MCalendarDay) => MCalendarDay;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
