import type { ComputedRef, InjectionKey } from 'vue';

export interface MGridContext {
  column: ComputedRef<number>;
  bordered: ComputedRef<boolean>;
  gutter: ComputedRef<number>;
}

export const M_GRID_KEY: InjectionKey<MGridContext> = Symbol('m-grid');
