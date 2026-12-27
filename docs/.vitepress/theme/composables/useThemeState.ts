import { computed, effectScope, onMounted, reactive, watch } from 'vue';

export interface ThemePreset {
  key: string;
  label: string;
  color: string;
  rgb: string;
  light: string;
}
export const THEME_PRESETS: ThemePreset[] = [
  { key: 'blue', label: '极客蓝', color: '#1677ff', rgb: '22 119 255', light: '#e8f3ff' },
  { key: 'maple', label: '炽枫橙', color: '#fa541c', rgb: '250 84 28', light: '#fff2e8' },
  { key: 'emerald', label: '森林绿', color: '#059669', rgb: '5 150 105', light: '#d1fae5' },
  { key: 'violet', label: '暗夜紫', color: '#7c3aed', rgb: '124 58 237', light: '#ede9fe' },
];
const state = reactive({ dark: false, presetKey: 'blue', initialized: false });
const currentPreset = computed(() => THEME_PRESETS.find((p) => p.key === state.presetKey) ?? THEME_PRESETS[0]);
const themeVars = computed(() => ({
  '--m-primary-color': currentPreset.value.color,
  '--m-primary-rgb': currentPreset.value.rgb,
  '--m-primary-color-light': state.dark ? `rgb(${currentPreset.value.rgb} / 16%)` : currentPreset.value.light,
}));
function applyToDom() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', state.dark);
  root.classList.toggle('m-theme-dark', state.dark);
  root.style.colorScheme = state.dark ? 'dark' : 'light';
  for (const [key, value] of Object.entries(themeVars.value)) root.style.setProperty(key, value);
  try {
    localStorage.setItem('maple-uni-docs-dark', state.dark ? '1' : '0');
    localStorage.setItem('maple-uni-docs-preset', state.presetKey);
  } catch {
    /* Storage may be unavailable in a private or embedded browser. */
  }
}
let watching = false;
export function useThemeState() {
  onMounted(() => {
    if (!state.initialized) {
      try {
        state.dark = localStorage.getItem('maple-uni-docs-dark') === '1';
        const preset = localStorage.getItem('maple-uni-docs-preset');
        if (THEME_PRESETS.some((p) => p.key === preset)) state.presetKey = preset!;
      } catch {
        /* Keep the default appearance if storage is unavailable. */
      }
      state.initialized = true;
    }
    applyToDom();
    if (!watching) {
      watching = true;
      effectScope(true).run(() => watch(() => [state.dark, state.presetKey], applyToDom));
    }
  });
  return {
    state,
    currentPreset,
    themeVars,
    presets: THEME_PRESETS,
    toggleDark: () => {
      state.dark = !state.dark;
    },
    setPreset: (key: string) => {
      if (THEME_PRESETS.some((p) => p.key === key)) state.presetKey = key;
    },
  };
}
