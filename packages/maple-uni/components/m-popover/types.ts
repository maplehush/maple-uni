export type MPopoverPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

export type MPopoverTheme = 'dark' | 'light';

export interface MPopoverAction {
  label: string;
  icon?: string;
  disabled?: boolean;
}

export interface MPopoverProps {
  show?: boolean;
  placement?: MPopoverPlacement;
  theme?: MPopoverTheme;
  content?: string;
  actions?: MPopoverAction[];
  showArrow?: boolean;
  closeOnClickOutside?: boolean;
}
