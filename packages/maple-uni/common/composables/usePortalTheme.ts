import { reactive, readonly } from 'vue';

export type MThemeMode = 'light' | 'dark';

interface PortalThemeState {
  theme: MThemeMode;
  varsStyle: string;
}

const portalThemeState = reactive<PortalThemeState>({
  theme: 'light',
  varsStyle: '',
});

export function updatePortalTheme(theme: MThemeMode, varsStyle: string): void {
  portalThemeState.theme = theme;
  portalThemeState.varsStyle = varsStyle;
}

export function usePortalTheme() {
  return readonly(portalThemeState);
}
