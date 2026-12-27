<template>
  <div class="phone-demo">
    <DemoSection scene-id="rate-basic" title="基础评分"
      ><MRate v-model="basic" size="24px" />
      <p class="demo-caption">评分：{{ basic }}</p></DemoSection
    >
    <DemoSection scene-id="rate-half" title="半星点选"
      ><MRate v-model="half" allow-half size="24px" />
      <p class="demo-caption">点击星星左半区选择半星：{{ half }}</p></DemoSection
    >
    <DemoSection scene-id="rate-readonly" title="只读评分"
      ><MRate :model-value="4" readonly size="24px" />
      <p class="demo-caption">评分只读，不响应点击</p></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MRate from '../../../../../packages/maple-uni/components/m-rate/m-rate.vue';
import { ref } from 'vue';
const basic = ref(3),
  half = ref(2.5);
</script>
<style scoped lang="scss">
:deep(.m-rate__item) {
  cursor: pointer;
}
</style>
