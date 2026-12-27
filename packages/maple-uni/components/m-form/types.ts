import type { ComputedRef, InjectionKey } from 'vue';

export interface MFormRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (value: unknown) => boolean | string | Promise<boolean | string>;
}

export type MFormRules = Record<string, MFormRule[]>;
export type MFormLayout = 'vertical' | 'horizontal';

export type MFormLabelAlign = 'left' | 'right' | 'top';

export interface MFormFieldInstance {
  name: string;
  validate: () => Promise<string>;
  clearValidate: () => void;
}

export interface MFormContext {
  layout: ComputedRef<MFormLayout>;
  disabled: ComputedRef<boolean>;
  clearValidate: (names?: string[]) => void;
  model: ComputedRef<Record<string, unknown>>;
  rules: ComputedRef<MFormRules>;
  labelWidth: ComputedRef<string>;
  labelAlign: ComputedRef<MFormLabelAlign>;
  registerField: (field: MFormFieldInstance) => void;
  unregisterField: (name: string) => void;
}

export interface MFormExpose {
  resetFields: (names?: string[]) => void;
  validate: () => Promise<{ valid: boolean; errors: Record<string, string> }>;
  clearValidate: (names?: string[]) => void;
}

export const M_FORM_KEY: InjectionKey<MFormContext> = Symbol('m-form');
