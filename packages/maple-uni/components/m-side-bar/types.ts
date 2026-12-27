import type { ComputedRef, InjectionKey } from 'vue';

export type MSideBarValue = string | number;

export interface MSideBarContext {
  modelValue: ComputedRef<MSideBarValue>;
  values: ComputedRef<MSideBarValue[]>;
  registerItem: (val: MSideBarValue) => void;
  unregisterItem: (val: MSideBarValue) => void;
  selectValue: (val: MSideBarValue) => void;
}

export const M_SIDE_BAR_KEY: InjectionKey<MSideBarContext> = Symbol('m-side-bar');
