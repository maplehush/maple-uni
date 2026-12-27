<template>
  <div class="phone-demo">
    <DemoSection scene-id="grid-basic" title="基础三列"
      ><MGrid :column="3"
        ><MGridItem
          v-for="item in items.slice(0, 6)"
          :key="item.text"
          :text="item.text"
          :icon="item.icon"
          @click="result = `最近点击：${item.text}`" /></MGrid
    ></DemoSection>
    <DemoSection scene-id="grid-column" title="自定义四列"
      ><MGrid :column="4"
        ><MGridItem
          v-for="item in items"
          :key="item.text"
          :text="item.text"
          :icon="item.icon"
          @click="result = `最近点击：${item.text}`" /></MGrid
    ></DemoSection>
    <DemoSection scene-id="grid-badge" title="角标与红点"
      ><MGrid :column="3"
        ><MGridItem text="消息" icon="message-circle" :badge="120" @click="result = '最近点击：消息'" /><MGridItem
          text="通知"
          icon="bell"
          dot
          @click="result = '最近点击：通知'" /><MGridItem
          text="收藏"
          icon="star"
          :badge="8"
          @click="result = '最近点击：收藏'" /></MGrid
    ></DemoSection>
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MGrid from '../../../../../packages/maple-uni/components/m-grid/m-grid.vue';
import MGridItem from '../../../../../packages/maple-uni/components/m-grid-item/m-grid-item.vue';
import { ref } from 'vue';
const result = ref('点击宫格查看反馈');
const items = [
  { text: '首页', icon: 'house' },
  { text: '探索', icon: 'compass' },
  { text: '相机', icon: 'camera' },
  { text: '收藏', icon: 'star' },
  { text: '设置', icon: 'settings' },
  { text: '消息', icon: 'message-circle' },
  { text: '礼物', icon: 'gift' },
  { text: '我的', icon: 'user' },
];
</script>
<style scoped lang="scss">
:deep(.m-grid-item) {
  cursor: pointer;
}
:deep(.m-grid-item .m-icon) {
  font-size: 23px;
}
</style>
