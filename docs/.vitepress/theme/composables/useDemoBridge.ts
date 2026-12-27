import { reactive } from 'vue';
const state = reactive({ activeSceneId: '', locateToken: 0, resetToken: 0, drawerOpen: false, savedWindowScrollY: 0 });
let highlightTimer: ReturnType<typeof setTimeout> | null = null;
let drawerVersion = 0;
let previousFocus: HTMLElement | null = null;
function clearHighlight() {
  if (highlightTimer) clearTimeout(highlightTimer);
  highlightTimer = null;
  state.activeSceneId = '';
}
export function useDemoBridge() {
  function openDrawer() {
    if (typeof window === 'undefined') return;
    if (!state.drawerOpen) {
      state.savedWindowScrollY = window.scrollY;
      previousFocus = document.activeElement as HTMLElement | null;
    }
    drawerVersion += 1;
    state.drawerOpen = true;
  }
  function closeDrawer(restore = true) {
    const version = ++drawerVersion;
    const wasOpen = state.drawerOpen;
    state.drawerOpen = false;
    if (typeof window !== 'undefined' && wasOpen && restore) {
      const top = state.savedWindowScrollY;
      requestAnimationFrame(() => {
        if (state.drawerOpen || version !== drawerVersion) return;
        window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
        if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
      });
    }
  }
  function locateScene(sceneId: string) {
    if (!sceneId) return;
    if (typeof window !== 'undefined' && window.innerWidth < 1200) openDrawer();
    clearHighlight();
    state.activeSceneId = sceneId;
    state.locateToken += 1;
    highlightTimer = setTimeout(clearHighlight, 1100);
  }
  function resetDemo() {
    clearHighlight();
    state.resetToken += 1;
  }
  return { state, openDrawer, closeDrawer, locateScene, resetDemo };
}
if (import.meta.hot) import.meta.hot.dispose(clearHighlight);
