import type { ComputedRef, InjectionKey } from 'vue';

export type MDropdownDirection = 'down' | 'up';

export interface MDropdownOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface MDropdownItemMeta {
  id: string;
  title: string;
  disabled: boolean;
}

export interface MDropdownBarRect {
  top: number;
  bottom: number;
  windowHeight: number;
}

export interface MDropdownMenuContext {
  activeId: ComputedRef<string>;
  direction: ComputedRef<MDropdownDirection>;
  barRect: ComputedRef<MDropdownBarRect>;
  registerItem: (meta: MDropdownItemMeta) => void;
  updateItem: (meta: MDropdownItemMeta) => void;
  unregisterItem: (id: string) => void;
  closeAll: () => void;
}

export const M_DROPDOWN_KEY: InjectionKey<MDropdownMenuContext> = Symbol('m-dropdown-menu');
