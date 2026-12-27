import type { CSSProperties } from 'vue';

export interface MUploadFile {
  url: string;
  size?: number;
  status?: 'done' | 'uploading' | 'failed';
}

export interface MUploadProps {
  modelValue?: MUploadFile[];
  maxCount?: number;
  retryable?: boolean;
  maxSize?: number;
  maxSelectCount?: number;
  disabled?: boolean;
  deletable?: boolean;
  customClass?: string;
  customStyle?: string | CSSProperties;
}
