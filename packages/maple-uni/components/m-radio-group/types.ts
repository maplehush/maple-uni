import type { ComputedRef, InjectionKey } from 'vue';

export type MRadioValue = string | number;
export type MRadioOptionType = 'default' | 'button';
export type MRadioButtonStyle = 'outline' | 'solid';

export interface MRadioGroupContext {
  modelValue: ComputedRef<MRadioValue>;
  disabled: ComputedRef<boolean>;
  optionType: ComputedRef<MRadioOptionType>;
  buttonStyle: ComputedRef<MRadioButtonStyle>;
  selectValue: (val: MRadioValue) => void;
}

export const M_RADIO_GROUP_KEY: InjectionKey<MRadioGroupContext> = Symbol('m-radio-group');
