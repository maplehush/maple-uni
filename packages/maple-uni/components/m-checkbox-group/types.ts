import type { ComputedRef, InjectionKey } from 'vue';

export type MCheckboxValue = string | number;

export interface MCheckboxGroupContext {
  modelValue: ComputedRef<MCheckboxValue[]>;
  disabled: ComputedRef<boolean>;
  max: ComputedRef<number>;
  toggleValue: (name: MCheckboxValue) => void;
}

export const M_CHECKBOX_GROUP_KEY: InjectionKey<MCheckboxGroupContext> = Symbol('m-checkbox-group');
