<template>
  <div class="phone-demo">
    <DemoSection scene-id="navbar-basic" title="标准白底"
      ><div class="browser-navbar">
        <button aria-label="返回上一页演示" @click="result = '触发 back，浏览器不执行原生返回'">
          <MIcon name="chevron-left" /></button
        ><strong>页面标题</strong><span /></div
    ></DemoSection>
    <DemoSection scene-id="navbar-variant" title="背景样式"
      ><div class="browser-navbar brand"><span /><strong>品牌主色</strong><span /></div>
      <div class="browser-navbar dark-nav"><span /><strong>深色模式</strong><span /></div
    ></DemoSection>
    <DemoSection scene-id="navbar-slots" title="自定义插槽"
      ><div class="browser-navbar">
        <button @click="result = '点击了左侧自定义操作'">取消</button><strong>编辑内容</strong
        ><button @click="result = '点击了右侧保存操作'">保存</button>
      </div></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import { ref } from 'vue';
const result = ref('安全区与胶囊避让以小程序真机为准');
</script>
<style scoped lang="scss">
.browser-navbar {
  display: grid;
  grid-template-columns: 52px 1fr 52px;
  align-items: center;
  min-height: 48px;
  text-align: center;
  background: var(--m-bg-color-container);
  border-bottom: 1px solid var(--m-border-level-1-color);
}
.browser-navbar strong {
  font-size: 14px;
}
.browser-navbar button {
  padding: 8px 0;
  border: 0;
  background: transparent;
  color: var(--m-primary-color);
  cursor: pointer;
}
.brand {
  background: var(--m-primary-color);
  color: white;
  margin-bottom: 12px;
}
.dark-nav {
  background: #18181b;
  color: white;
}
</style>
