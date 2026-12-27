import type { ComputedRef, InjectionKey } from 'vue';

export type MCollapseValue = string | number;
export type MCollapseModelValue = MCollapseValue | MCollapseValue[];

export interface MCollapseContext {
  activeNames: ComputedRef<MCollapseValue[]>;
  toggleItem: (name: MCollapseValue) => void;
}

export const M_COLLAPSE_KEY: InjectionKey<MCollapseContext> = Symbol('m-collapse');
