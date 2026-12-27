export type MDialogConfirmTheme = 'primary' | 'danger';

export interface MDialogProps {
  show?: boolean;
  title?: string;
  content?: string;
  showCancel?: boolean;
  cancelText?: string;
  confirmText?: string;
  confirmTheme?: MDialogConfirmTheme;
  closeOnOverlayClick?: boolean;
  overlayBlur?: boolean;
}
