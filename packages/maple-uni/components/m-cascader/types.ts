export interface MCascaderOption {
  label: string;
  value: string | number;
  children?: MCascaderOption[];
}

export interface MCascaderProps {
  show?: boolean;
  modelValue?: Array<string | number>;
  options?: MCascaderOption[];
  title?: string;
  theme?: 'tab' | 'step';
  placeholder?: string;
}
