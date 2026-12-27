<template>
  <div class="phone-demo">
    <DemoSection scene-id="swipe-cell-basic" title="右侧操作"
      ><BrowserSwipeCell
        ref="basic"
        title="可滑动条目"
        @action="
          result = `已点击：${$event}`;
          basic?.close();
        "
      />
      <div class="demo-choices swipe-controls">
        <button @click="basic?.open('right')">展开右侧</button><button @click="basic?.close()">收起</button>
      </div></DemoSection
    >
    <DemoSection scene-id="swipe-cell-both" title="双向操作"
      ><BrowserSwipeCell
        ref="both"
        title="双向滑动条目"
        both
        @action="
          result = `已点击：${$event}`;
          both?.close();
        "
      />
      <div class="demo-choices swipe-controls">
        <button @click="both?.open('left')">展开左侧</button><button @click="both?.open('right')">展开右侧</button>
      </div></DemoSection
    >
    <DemoSection scene-id="swipe-cell-async" title="异步关闭确认"
      ><BrowserSwipeCell ref="asyncCell" title="删除前确认" @action="confirm = true" />
      <div class="demo-choices swipe-controls">
        <button @click="asyncCell?.open('right')">展开右侧</button>
      </div></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
    <BrowserPopup
      :show="confirm"
      title="删除确认"
      placement="center"
      :closable="!pending"
      :close-on-overlay-click="!pending"
      :dismissible="!pending"
      @close="confirm = false"
      ><p>是否删除此演示条目？</p>
      <div class="demo-buttons">
        <button class="demo-action" :disabled="pending" @click="confirm = false">取消</button
        ><button class="demo-action" :disabled="pending" @click="remove">
          {{ pending ? '处理中...' : '确认删除' }}
        </button>
      </div></BrowserPopup
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { ref } from 'vue';
import BrowserSwipeCell from '../../components/BrowserSwipeCell.vue';
import BrowserPopup from '../../components/BrowserPopup.vue';
import { useDemoTimers } from '../../composables/useDemoTimers';
const { later } = useDemoTimers();
type Cell = { open: (side: 'left' | 'right') => void; close: () => void };
const basic = ref<Cell>(),
  both = ref<Cell>(),
  asyncCell = ref<Cell>(),
  confirm = ref(false),
  pending = ref(false),
  result = ref('滑动或点击辅助按钮查看操作');
function remove() {
  if (pending.value) return;
  pending.value = true;
  later(() => {
    pending.value = false;
    confirm.value = false;
    asyncCell.value?.close();
    result.value = '已确认删除，条目已归位（模拟）';
  }, 400);
}
</script>
<style scoped lang="scss">
.swipe-controls {
  margin-top: 12px;
}
</style>
