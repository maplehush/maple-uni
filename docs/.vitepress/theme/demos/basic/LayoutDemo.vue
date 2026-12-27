<template>
  <div class="phone-demo">
    <DemoSection scene-id="layout-basic" title="24 栅格列宽"
      ><div class="demo-stack">
        <MRow
          ><MCol :span="12"><div class="grid-cell">12</div></MCol
          ><MCol :span="12"><div class="grid-cell alt">12</div></MCol></MRow
        ><MRow
          ><MCol v-for="i in 3" :key="i" :span="8"><div class="grid-cell" :class="{ alt: i === 2 }">8</div></MCol></MRow
        >
      </div></DemoSection
    >
    <DemoSection scene-id="layout-gutter" title="列间距"
      ><label class="demo-field"
        >间距 {{ gutter }}rpx <input v-model.number="gutter" type="range" min="0" max="40" step="4" aria-label="列间距"
      /></label>
      <div class="browser-gutter" :style="{ '--demo-half-gutter': `${gutter / 4}px` }">
        <MRow :gutter="gutter"
          ><MCol v-for="i in 3" :key="i" :span="8"><div class="grid-cell">8</div></MCol></MRow
        >
      </div></DemoSection
    >
    <DemoSection scene-id="layout-offset" title="列偏移"
      ><MRow
        ><MCol :span="8" :offset="8"><div class="grid-cell">offset 8</div></MCol></MRow
      ></DemoSection
    >
    <DemoSection scene-id="layout-align" title="弹性对齐"
      ><label class="demo-field"
        >水平对齐
        <select v-model="justify" aria-label="水平对齐">
          <option v-for="value in justifies" :key="value">{{ value }}</option>
        </select></label
      ><label class="demo-field"
        >垂直对齐
        <select v-model="align" aria-label="垂直对齐">
          <option v-for="value in aligns" :key="value">{{ value }}</option>
        </select></label
      ><MRow :justify="justify" :align="align" custom-class="align-preview"
        ><MCol :span="6"><div class="grid-cell">6</div></MCol
        ><MCol :span="6"><div class="grid-cell tall">6</div></MCol></MRow
      ></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MRow from '../../../../../packages/maple-uni/components/m-row/m-row.vue';
import MCol from '../../../../../packages/maple-uni/components/m-col/m-col.vue';
import { ref } from 'vue';
const gutter = ref(16);
const justifies = ['start', 'end', 'center', 'space-between', 'space-around'] as const;
const aligns = ['top', 'center', 'bottom'] as const;
const justify = ref<(typeof justifies)[number]>('space-between');
const align = ref<(typeof aligns)[number]>('center');
</script>
<style scoped lang="scss">
.grid-cell {
  padding: 10px 0;
  text-align: center;
  background: var(--m-primary-color);
  color: #fff;
  border-radius: 4px;
  font-size: 12px;
}
.grid-cell.alt {
  opacity: 0.65;
}
.tall {
  padding: 24px 0;
}
:deep(.align-preview) {
  min-height: 80px;
}
.browser-gutter :deep(.m-row) {
  margin-left: calc(-1 * var(--demo-half-gutter));
  margin-right: calc(-1 * var(--demo-half-gutter));
}
.browser-gutter :deep(.m-col) {
  padding-left: var(--demo-half-gutter);
  padding-right: var(--demo-half-gutter);
}
</style>
