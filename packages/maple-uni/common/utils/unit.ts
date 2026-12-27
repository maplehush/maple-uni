export { addUnit, pxToRpx, rpxToPx, styleToString } from '../../utils/style';

export function isImagePath(name?: string): boolean {
  if (!name) return false;
  return name.includes('/') || name.startsWith('http://') || name.startsWith('https://') || name.startsWith('data:');
}
