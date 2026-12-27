<template>
  <div class="phone-demo">
    <DemoSection scene-id="privacy-popup-basic" title="隐私协议弹窗"
      ><button class="demo-action" @click="mode = 'basic'">打开隐私弹窗</button></DemoSection
    >
    <DemoSection scene-id="privacy-popup-custom" title="自定义协议文案"
      ><button class="demo-action" @click="mode = 'custom'">查看自定义协议</button></DemoSection
    >
    <p class="demo-caption">仅为交互示意，不代表真实微信授权。</p>
    <p class="demo-result" role="status">{{ result }}</p>
    <BrowserPopup
      :show="!!mode"
      title="隐私保护指引"
      placement="center"
      hide-header
      :closable="false"
      :close-on-overlay-click="false"
      :dismissible="false"
      @close="mode = null"
      ><div class="privacy-demo">
        <MIcon name="shield-check" size="32px" color="var(--m-primary-color)" aria-hidden="true" />
        <h4>{{ mode === 'custom' ? '请阅读服务协议' : '隐私保护指引' }}</h4>
        <p>
          在继续使用前，请阅读<button class="privacy-link" @click="result = '模拟查看协议文案'">
            {{ mode === 'custom' ? '《Maple 服务协议》' : '《用户隐私保护指引》' }}</button
          >。
        </p>
        <small>此处点击不会产生真实授权。</small>
        <div class="demo-buttons">
          <button class="demo-action" @click="decide('拒绝')">拒绝</button
          ><button class="demo-action" @click="decide('同意')">同意</button>
        </div>
      </div></BrowserPopup
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import { ref } from 'vue';
import BrowserPopup from '../../components/BrowserPopup.vue';
const mode = ref<'basic' | 'custom' | null>(null),
  result = ref('尚未选择');
function decide(value: string) {
  result.value = `模拟${value}协议`;
  mode.value = null;
}
</script>
<style scoped lang="scss">
.privacy-demo {
  text-align: center;
}
.privacy-demo h4 {
  margin: 12px 0;
  font-size: 16px;
}
.privacy-demo p {
  font-size: 13px;
  line-height: 1.7;
}
.privacy-demo small {
  font-size: 10px;
  color: var(--m-text-color-secondary);
}
.privacy-demo .demo-buttons {
  justify-content: center;
  margin-top: 18px;
}
.privacy-link {
  border: 0;
  background: transparent;
  color: var(--m-primary-color);
  padding: 0;
  font: inherit;
  cursor: pointer;
}
</style>
