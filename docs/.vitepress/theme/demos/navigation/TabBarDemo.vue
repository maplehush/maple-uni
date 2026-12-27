<template>
  <div class="phone-demo">
    <DemoSection scene-id="tabbar-basic" title="基础切换"
      ><p class="demo-panel">当前页面：{{ basic }}</p>
      <MTabbar v-model="basic" :fixed="false" :safe-area-inset-bottom="false" :items="items"
    /></DemoSection>
    <DemoSection scene-id="tabbar-badge" title="徽标与红点"
      ><p class="demo-panel">当前页面：{{ badge }}</p>
      <MTabbar v-model="badge" :fixed="false" :safe-area-inset-bottom="false"
        ><MTabbarItem value="home" label="首页" icon="house" dot /><MTabbarItem
          value="messages"
          label="消息"
          icon="message-circle"
          :badge="120" /><MTabbarItem value="profile" label="我的" icon="user" /></MTabbar
    ></DemoSection>
    <DemoSection scene-id="tabbar-color" title="激活颜色"
      ><label class="demo-field">激活颜色 <input type="color" v-model="color" aria-label="底栏激活颜色" /></label>
      <p class="demo-panel">当前页面：{{ custom }}</p>
      <MTabbar v-model="custom" :fixed="false" :safe-area-inset-bottom="false" :items="items" :active-color="color"
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MTabbar from '../../../../../packages/maple-uni/components/m-tabbar/m-tabbar.vue';
import MTabbarItem from '../../../../../packages/maple-uni/components/m-tabbar-item/m-tabbar-item.vue';
import { ref } from 'vue';
const basic = ref('home'),
  badge = ref('home'),
  custom = ref('home'),
  color = ref('#722ed1');
const items = [
  { value: 'home', label: '首页', icon: 'house' },
  { value: 'messages', label: '消息', icon: 'message-circle' },
  { value: 'profile', label: '我的', icon: 'user' },
];
</script>
<style scoped lang="scss">
:deep(.m-tabbar__item) {
  cursor: pointer;
}
</style>
