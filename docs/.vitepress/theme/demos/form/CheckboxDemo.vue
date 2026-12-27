<template>
  <div class="phone-demo">
    <DemoSection scene-id="checkbox-basic" title="基础勾选"
      ><MCheckbox
        v-model="basic"
        label="同意协议"
        role="checkbox"
        :aria-checked="basic"
        tabindex="0"
        @keydown.space.prevent="basic = !basic"
      />
      <p class="demo-caption">当前值：{{ basic }}</p></DemoSection
    >
    <DemoSection scene-id="checkbox-shape" title="勾选形状"
      ><div class="demo-stack">
        <MCheckbox
          v-model="square"
          shape="square"
          label="方形勾选"
          role="checkbox"
          :aria-checked="square"
          tabindex="0"
          @keydown.space.prevent="square = !square"
        /><MCheckbox
          v-model="round"
          shape="round"
          label="圆形勾选"
          role="checkbox"
          :aria-checked="round"
          tabindex="0"
          @keydown.space.prevent="round = !round"
        /></div
    ></DemoSection>
    <DemoSection scene-id="checkbox-disabled" title="禁用状态"
      ><div class="demo-stack">
        <MCheckbox
          :model-value="false"
          label="未选禁用"
          disabled
          role="checkbox"
          aria-disabled="true"
          aria-checked="false"
        /><MCheckbox
          :model-value="true"
          label="已选禁用"
          disabled
          role="checkbox"
          aria-disabled="true"
          aria-checked="true"
        /></div
    ></DemoSection>
    <DemoSection scene-id="checkbox-group" title="多选组"
      ><MCheckboxGroup v-model="selected" :max="2"
        ><MCheckbox name="vue" label="Vue" /><MCheckbox name="uni" label="Uni" /><MCheckbox
          name="ts"
          label="TypeScript"
      /></MCheckboxGroup>
      <p class="demo-caption" role="status">最多选两项：{{ selected.join(', ') || '无' }}</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MCheckbox from '../../../../../packages/maple-uni/components/m-checkbox/m-checkbox.vue';
import MCheckboxGroup from '../../../../../packages/maple-uni/components/m-checkbox-group/m-checkbox-group.vue';
import { ref } from 'vue';
const basic = ref(false),
  square = ref(true),
  round = ref(true),
  selected = ref<Array<string | number>>(['vue']);
</script>
<style scoped lang="scss">
:deep(.m-checkbox) {
  cursor: pointer;
}
</style>
