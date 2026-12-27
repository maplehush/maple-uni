export interface MShareSheetOption {
  name: string;
  icon: string;
  color?: string;
  openType?: 'share' | '';
}

export interface MShareSheetProps {
  show?: boolean;
  title?: string;
  description?: string;
  options?: MShareSheetOption[] | MShareSheetOption[][];
  cancelText?: string;
}
