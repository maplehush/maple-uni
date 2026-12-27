<template>
  <div class="phone-demo">
    <DemoSection scene-id="cell-basic" title="基础通栏"
      ><MCellGroup
        ><MCell title="标题" value="内容" /><MCell title="带描述" description="辅助说明信息" value="详情" /><MCell
          title="可点击项"
          value="查看"
          is-link
          @click="result = '点击了可点击项'" /></MCellGroup
    ></DemoSection>
    <DemoSection scene-id="cell-inset" title="圆角卡片分组"
      ><MCellGroup title="账户设置" inset
        ><MCell title="个人资料" value="已完善" is-link @click="result = '点击了个人资料'" /><MCell
          title="安全设置"
          value="已开启"
          is-link
          @click="result = '点击了安全设置'" /></MCellGroup
    ></DemoSection>
    <DemoSection scene-id="cell-slots" title="自定义插槽"
      ><MCellGroup
        ><MCell title="消息通知"
          ><template #icon><MIcon name="bell" color="var(--m-primary-color)" /></template
          ><MSwitch
            v-model="enabled"
            size="small"
            role="switch"
            aria-label="消息通知"
            :aria-checked="enabled"
            tabindex="0"
            @click.stop
            @keydown.space.prevent="enabled = !enabled" /></MCell
        ><MCell
          ><template #title><strong class="custom-title">自定义标题</strong></template
          ><span class="demo-caption">右侧插槽</span></MCell
        ></MCellGroup
      >
      <p class="demo-caption">通知：{{ enabled ? '开启' : '关闭' }}</p></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MCellGroup from '../../../../../packages/maple-uni/components/m-cell-group/m-cell-group.vue';
import MCell from '../../../../../packages/maple-uni/components/m-cell/m-cell.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import MSwitch from '../../../../../packages/maple-uni/components/m-switch/m-switch.vue';
import { ref } from 'vue';
const enabled = ref(true),
  result = ref('点击单元格查看反馈');
</script>
<style scoped lang="scss">
.custom-title {
  font-size: 13px;
  color: var(--m-primary-color);
}
</style>
