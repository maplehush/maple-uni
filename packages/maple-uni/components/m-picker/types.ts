export interface MPickerOption {
  label: string;
  value: string | number;
}

export type MPickerColumns = MPickerOption[] | MPickerOption[][];

export interface MPickerProps {
  show?: boolean;
  modelValue?: Array<string | number>;
  columns?: MPickerColumns;
  title?: string;
  cancelText?: string;
  confirmText?: string;
  closeOnOverlayClick?: boolean;
}
