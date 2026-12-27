export interface MActionSheetItem {
  label: string;
  subname?: string;
  danger?: boolean;
  disabled?: boolean;
}

export interface MActionSheetProps {
  show?: boolean;
  description?: string;
  actions?: MActionSheetItem[];
  cancelText?: string;
  closeOnOverlayClick?: boolean;
}
