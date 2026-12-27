export interface MIndexListGroup {
  index: string;
  title?: string;
  items: Array<{ label: string; value?: string | number; desc?: string }>;
}

export interface MIndexListProps {
  groups?: MIndexListGroup[];
  height?: string | number;
  sticky?: boolean;
  vibrate?: boolean;
}
