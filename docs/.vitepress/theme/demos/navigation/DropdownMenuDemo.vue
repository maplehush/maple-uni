<template>
  <div class="phone-demo">
    <DemoSection scene-id="dropdown-basic" title="基础选择"
      ><div class="dropdown-area">
        <button class="dropdown-trigger" :aria-expanded="open === 'basic'" @click="toggle('basic')">
          {{ selected }} <MIcon name="chevron-down" />
        </button>
        <div v-if="open === 'basic'" class="dropdown-mask" @click.self="open = ''">
          <div class="dropdown-panel">
            <button
              v-for="option in options"
              :key="option"
              :aria-pressed="selected === option"
              @click="
                selected = option;
                open = '';
              "
            >
              {{ option }}
            </button>
          </div>
        </div>
        <p class="demo-caption">当前排序：{{ selected }}</p>
      </div></DemoSection
    >
    <DemoSection scene-id="dropdown-custom" title="自定义筛选"
      ><div class="dropdown-area">
        <button class="dropdown-trigger" :aria-expanded="open === 'custom'" @click="toggle('custom')">
          自定义筛选 <MIcon name="chevron-down" />
        </button>
        <div v-if="open === 'custom'" class="dropdown-mask" @click.self="open = ''">
          <div class="dropdown-panel custom-filter">
            <label class="demo-field"
              >价格上限：{{ price }}
              <input v-model.number="price" type="range" min="0" max="1000" step="100" aria-label="价格上限" /></label
            ><button
              class="demo-action"
              @click="
                applied = price;
                open = '';
              "
            >
              应用筛选
            </button>
          </div>
        </div>
        <p class="demo-caption" role="status">已应用上限：{{ applied }}</p>
      </div></DemoSection
    >
    <DemoSection scene-id="dropdown-disabled" title="禁用项"
      ><div class="dropdown-area">
        <button class="dropdown-trigger" disabled>禁用菜单 <MIcon name="chevron-down" /></button
        ><button class="dropdown-trigger" :aria-expanded="open === 'disabled'" @click="toggle('disabled')">
          可选菜单 <MIcon name="chevron-down" />
        </button>
        <div v-if="open === 'disabled'" class="dropdown-mask disabled-mask" @click.self="open = ''">
          <div class="dropdown-panel">
            <button disabled>暂不可选</button
            ><button
              @click="
                disabledResult = '已选择可用选项';
                open = '';
              "
            >
              可用选项
            </button>
          </div>
        </div>
        <p class="demo-caption" role="status">{{ disabledResult }}</p>
      </div></DemoSection
    >
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import { ref } from 'vue';
const open = ref(''),
  selected = ref('默认排序'),
  price = ref(500),
  applied = ref(500),
  disabledResult = ref('禁用项不响应');
const options = ['默认排序', '价格升序', '销量优先'];
function toggle(value: string) {
  open.value = open.value === value ? '' : value;
}
</script>
<style scoped lang="scss">
.dropdown-area {
  position: relative;
  min-height: 250px;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 8px;
  overflow: hidden;
}
.dropdown-trigger {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border: 0;
  border-bottom: 1px solid var(--m-border-level-1-color);
  color: var(--m-text-color-primary);
  background: var(--m-bg-color-container);
  cursor: pointer;
}
.dropdown-area > p {
  padding: 12px;
}
.dropdown-mask {
  position: absolute;
  inset: 42px 0 0;
  z-index: 3;
  background: rgb(0 0 0 / 20%);
}
.dropdown-mask.disabled-mask {
  top: 84px;
}
.dropdown-panel {
  max-height: 100%;
  overflow-y: auto;
  background: var(--m-bg-color-container);
}
.dropdown-panel > button:not(.demo-action) {
  display: block;
  width: 100%;
  padding: 12px;
  text-align: left;
  border: 0;
  background: transparent;
  color: var(--m-text-color-primary);
  cursor: pointer;
}
.dropdown-panel button[aria-pressed='true'] {
  color: var(--m-primary-color);
}
.custom-filter {
  padding: 16px;
}
</style>
