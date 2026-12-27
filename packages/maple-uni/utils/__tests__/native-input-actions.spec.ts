import { computed, ref, watchEffect } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { useNativeInputActions } from '../../common/composables/useNativeInputActions';

vi.mock('vue', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue')>()),
  onBeforeUnmount: vi.fn(),
}));

describe('native input clear', () => {
  it.each(['微信', ''])('重建原生节点以清理输入，逻辑值为 %j', async (initialValue) => {
    const value = ref(initialValue);
    const { clearNativeValue, inputMounted } = useNativeInputActions(value);
    const mountedStates: boolean[] = [];
    const stop = watchEffect(() => mountedStates.push(inputMounted.value));

    await clearNativeValue();

    stop();
    expect(value.value).toBe('');
    expect(mountedStates).toEqual([true, false, true]);
  });

  it('受控值未回写时保留原生节点和值', async () => {
    const update = vi.fn();
    const value = computed({ get: () => '受控值', set: update });
    const { clearNativeValue, inputMounted } = useNativeInputActions(value);
    const mountedStates: boolean[] = [];
    const stop = watchEffect(() => mountedStates.push(inputMounted.value));

    await clearNativeValue();

    stop();
    expect(update).toHaveBeenCalledWith('');
    expect(value.value).toBe('受控值');
    expect(mountedStates).toEqual([true]);
  });
});
