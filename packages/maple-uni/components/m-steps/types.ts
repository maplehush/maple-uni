import type { ComputedRef, InjectionKey } from 'vue';

export type MStepsDirection = 'horizontal' | 'vertical';
export type MStepsTheme = 'default' | 'dot';
export type MStepStatus = 'wait' | 'process' | 'finish' | 'error';

export interface MStepsContext {
  current: ComputedRef<number>;
  direction: ComputedRef<MStepsDirection>;
  theme: ComputedRef<MStepsTheme>;
  status: ComputedRef<MStepStatus>;
  clickable: ComputedRef<boolean>;
  registerStep: (uid: string) => void;
  unregisterStep: (uid: string) => void;
  getStepIndex: (uid: string) => number;
  onStepClick: (index: number) => void;
}

export const M_STEPS_KEY: InjectionKey<MStepsContext> = Symbol('m-steps');
