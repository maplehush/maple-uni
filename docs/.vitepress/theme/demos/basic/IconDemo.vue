<template>
  <div class="phone-demo">
    <DemoSection scene-id="icon-basic" title="基础与语义色"
      ><div class="demo-buttons">
        <MIcon
          v-for="(name, i) in ['house', 'circle-check', 'triangle-alert', 'circle-x']"
          :key="name"
          :name="name"
          :color="colors[i]"
          size="24px"
          :aria-label="name"
          role="img"
        /></div
    ></DemoSection>
    <DemoSection scene-id="icon-size" title="尺寸规格"
      ><div class="demo-control-row">
        <div v-for="size in [16, 24, 32]" :key="size" class="demo-size-item">
          <MIcon name="star" :size="`${size}px`" /><span>{{ size * 2 }}rpx</span>
        </div>
      </div></DemoSection
    >
    <DemoSection scene-id="icon-spin" title="旋转动效"
      ><MIcon name="loader-circle" spin size="24px" color="var(--m-primary-color)"
    /></DemoSection>
    <DemoSection scene-id="icon-gallery" title="全量图标检索"
      ><label class="demo-field"
        >搜索图标 <input v-model="query" type="search" placeholder="例如 arrow / 向上" aria-label="搜索图标"
      /></label>
      <p class="demo-caption" role="status">{{ filtered.length }} / {{ names.length }} 个图标</p>
      <div class="icon-gallery">
        <button v-for="name in filtered" :key="name" :aria-label="`复制图标名 ${name}`" @click="copy(name)">
          <MIcon :name="name" size="22px" aria-hidden="true" /><span>{{ name }}</span>
        </button>
      </div>
      <p v-if="!filtered.length" class="demo-caption">没有匹配的图标</p></DemoSection
    >
    <p class="demo-result" role="status">{{ copied ? `已复制图标名：${copied}` : '点击图标复制名称' }}</p>
    <p v-if="message" class="demo-toast" role="status">{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MIcon from '../../../../../packages/maple-uni/components/m-icon/m-icon.vue';
import { computed, ref } from 'vue';
import names from '../../../../../packages/maple-uni/components/m-icon/icons.config.json';
import { useDemoFeedback } from '../../composables/useDemoFeedback';
const { message, copied, copy } = useDemoFeedback();
const query = ref('');
const aliases: Record<string, string> = {
  'arrow-up': '向上 箭头',
  house: '首页 房屋',
  user: '用户',
  search: '搜索',
  copy: '复制',
  star: '星标 收藏',
  heart: '爱心',
  settings: '设置',
  'loader-circle': '加载 圆环',
};
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return names.filter((name) => `${name} ${aliases[name] || ''}`.includes(q));
});
const colors = ['var(--m-primary-color)', 'var(--m-success-color)', 'var(--m-warning-color)', 'var(--m-danger-color)'];
</script>
<style scoped lang="scss">
.icon-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.icon-gallery button {
  min-height: 76px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 8px 3px;
  background: var(--m-bg-color-page);
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 8px;
  color: var(--m-text-color-primary);
  cursor: pointer;
}
.icon-gallery span {
  font-size: 10px;
  overflow-wrap: anywhere;
}
</style>
