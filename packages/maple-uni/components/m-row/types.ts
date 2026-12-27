import type { ComputedRef, InjectionKey } from 'vue';

export interface MRowContext {
  gutter: ComputedRef<number>;
}

export const M_ROW_KEY: InjectionKey<MRowContext> = Symbol('m-row');
