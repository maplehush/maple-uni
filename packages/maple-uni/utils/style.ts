import type { CSSProperties } from 'vue';
import { isNumeric } from './is';

export function addUnit(value?: string | number, defaultUnit = 'rpx'): string {
  if (value === undefined || value === null || value === '') return '';
  if (isNumeric(value)) return `${value}${defaultUnit}`;
  return String(value);
}

export function rpxToPx(rpx: number, screenWidth = 375): number {
  return (rpx * screenWidth) / 750;
}

export function pxToRpx(px: number, screenWidth = 375): number {
  return (px * 750) / screenWidth;
}

export function styleToString(style?: string | CSSProperties | null): string {
  if (!style) return '';
  if (typeof style === 'string') return style;

  const chunks: string[] = [];
  for (const [key, val] of Object.entries(style)) {
    if (val === undefined || val === null || val === '') continue;
    const kebab = key.startsWith('--') ? key : key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    chunks.push(`${kebab}: ${val}`);
  }
  return chunks.join('; ');
}
