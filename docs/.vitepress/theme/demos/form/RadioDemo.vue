<template>
  <div class="phone-demo">
    <DemoSection scene-id="radio-basic" title="圆点单选"
      ><MRadioGroup v-model="basic"
        ><MRadio name="one" label="选项一" /><MRadio name="two" label="选项二"
      /></MRadioGroup>
      <p class="demo-caption">当前值：{{ basic }}</p></DemoSection
    >
    <DemoSection scene-id="radio-icon" title="对勾图标"
      ><MRadioGroup v-model="check"
        ><MRadio name="one" label="对勾一" icon="check" /><MRadio name="two" label="对勾二" icon="check" /></MRadioGroup
    ></DemoSection>
    <DemoSection scene-id="radio-button" title="按钮组"
      ><MRadioGroup v-model="button" option-type="button" button-style="solid" direction="horizontal"
        ><MRadio name="day" label="日" /><MRadio name="week" label="周" /><MRadio name="month" label="月"
      /></MRadioGroup>
      <p class="demo-caption">当前值：{{ button }}</p></DemoSection
    >
    <DemoSection scene-id="radio-disabled" title="禁用状态"
      ><MRadioGroup v-model="disabled" disabled
        ><MRadio name="one" label="已选禁用" /><MRadio name="two" label="未选禁用" /></MRadioGroup
    ></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MRadio from '../../../../../packages/maple-uni/components/m-radio/m-radio.vue';
import MRadioGroup from '../../../../../packages/maple-uni/components/m-radio-group/m-radio-group.vue';
import { ref } from 'vue';
const basic = ref<string | number>('one'),
  check = ref<string | number>('one'),
  button = ref<string | number>('day'),
  disabled = ref<string | number>('one');
</script>
<style scoped lang="scss">
:deep(.m-radio) {
  cursor: pointer;
}
</style>
