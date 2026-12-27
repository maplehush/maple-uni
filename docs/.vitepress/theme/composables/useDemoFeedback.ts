import { onBeforeUnmount, ref } from 'vue';
/** Browser-only feedback stays in the phone's containing block. */
export function useDemoFeedback() {
  const message = ref('');
  const copied = ref('');
  let timer: ReturnType<typeof setTimeout> | undefined;
  let disposed = false;
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      if (disposed) return;
      copied.value = value;
      message.value = `已复制：${value}`;
    } catch {
      if (disposed) return;
      message.value = '复制失败，请手动选择文档中的内容';
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      message.value = '';
    }, 1500);
  }
  onBeforeUnmount(() => {
    disposed = true;
    clearTimeout(timer);
  });
  return { message, copied, copy };
}
