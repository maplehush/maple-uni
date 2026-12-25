import type { CSSProperties } from 'vue';

export function addUnit(value?: string | number): string {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value === 'number' || /^-?\d+(\.\d+)?$/.test(String(value).trim())) {
    return `${value}rpx`;
  }
  return String(value);
}

export function isImagePath(name?: string): boolean {
  if (!name) return false;
  return name.includes('/') || name.startsWith('http://') || name.startsWith('https://') || name.startsWith('data:');
}

export function styleToString(style?: string | CSSProperties): string {
  if (!style) return '';
  if (typeof style === 'string') return style;
  return Object.entries(style)
    .filter(([, val]) => val !== undefined && val !== null && val !== '')
    .map(([key, val]) => {
      const kebab = key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
      return `${kebab}: ${val}`;
    })
    .join('; ');
}
