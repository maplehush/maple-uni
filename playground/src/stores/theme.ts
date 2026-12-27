import type { MThemeMode } from 'maple-uni';
import { computed, reactive } from 'vue';

export type DemoSkinKey = 'blue' | 'maple' | 'crimson' | 'emerald' | 'violet';

export interface DemoSkinItem {
  key: DemoSkinKey;
  label: string;
  color: string;
  rgb: string;
  light: string;
}

export const SKIN_LIST: DemoSkinItem[] = [
  { key: 'blue', label: '默认蓝', color: '#1677ff', rgb: '22 119 255', light: '#e8f3ff' },
  { key: 'maple', label: '炽枫橙', color: '#fa541c', rgb: '250 84 28', light: '#fff2e8' },
  { key: 'crimson', label: '绯樱红', color: '#e11d48', rgb: '225 29 72', light: '#ffe4e6' },
  { key: 'emerald', label: '翡翠绿', color: '#059669', rgb: '5 150 105', light: '#d1fae5' },
  { key: 'violet', label: '星云紫', color: '#7c3aed', rgb: '124 58 237', light: '#ede9fe' },
];

const state = reactive<{
  mode: MThemeMode;
  skin: DemoSkinKey;
}>({
  mode: 'light',
  skin: 'blue',
});

export function useDemoTheme() {
  const themeVars = computed<Record<string, string>>(() => {
    const found = SKIN_LIST.find((s) => s.key === state.skin) || SKIN_LIST[0];
    return {
      '--m-primary-color': found.color,
      '--m-primary-rgb': found.rgb,
    };
  });

  function toggleMode() {
    state.mode = state.mode === 'light' ? 'dark' : 'light';
  }

  function setSkin(skin: DemoSkinKey) {
    state.skin = skin;
  }

  return {
    state,
    themeVars,
    toggleMode,
    setSkin,
  };
}
