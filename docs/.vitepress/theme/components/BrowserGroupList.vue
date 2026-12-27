<template>
  <div class="browser-groups" :class="{ indexed }">
    <nav :aria-label="indexed ? '分组字母索引' : '侧栏菜单'">
      <button
        v-for="(group, i) in groups"
        :key="group.index"
        :aria-current="active === i ? 'true' : undefined"
        :aria-label="`定位分组 ${group.index}`"
        @click="jump(i)"
      >
        {{ indexed ? group.index : group.title }}<span v-if="badge && i === 0" class="group-dot" /><span
          v-if="badge && i === 1"
          class="group-badge"
          >8</span
        >
      </button>
    </nav>
    <div
      ref="scroll"
      class="demo-local-scroll group-scroll"
      tabindex="0"
      aria-label="分组内容滚动区"
      @scroll="onScroll"
    >
      <section v-for="group in groups" :key="group.index" :data-group="group.index">
        <h5>{{ group.title }}</h5>
        <button v-for="item in group.items" :key="item" class="group-item" @click="selected = item">{{ item }}</button>
      </section>
    </div>
  </div>
  <p class="demo-caption" role="status">
    当前分组：{{ groups[active]?.index }}{{ selected ? `；已选择：${selected}` : '' }}
  </p>
</template>
<script setup lang="ts">
import { ref } from 'vue';
const props = defineProps<{
  indexed?: boolean;
  badge?: boolean;
  groups: { index: string; title: string; items: string[] }[];
}>();
const scroll = ref<HTMLElement>(),
  active = ref(0),
  selected = ref('');
function jump(index: number) {
  const group = scroll.value?.children[index] as HTMLElement | undefined;
  if (!group || !scroll.value) return;
  active.value = index;
  scroll.value.scrollTo({
    top: group.offsetTop,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
}
function onScroll() {
  if (!scroll.value) return;
  let next = 0;
  for (const [i, group] of [...scroll.value.children].entries()) {
    if ((group as HTMLElement).offsetTop <= scroll.value.scrollTop + 2) next = i;
  }
  active.value = Math.min(next, props.groups.length - 1);
}
</script>
<style scoped lang="scss">
.browser-groups {
  display: flex;
  position: relative;
  height: 260px;
  overflow: hidden;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 8px;
}
.browser-groups nav {
  width: 78px;
  flex-shrink: 0;
  overflow-y: auto;
  background: var(--m-bg-color-secondarycontainer);
}
.browser-groups nav button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 100%;
  min-height: 48px;
  border: 0;
  background: transparent;
  color: var(--m-text-color-secondary);
  cursor: pointer;
  font-size: 12px;
}
.browser-groups nav button[aria-current='true'] {
  background: var(--m-bg-color-container);
  color: var(--m-primary-color);
  font-weight: bold;
}
.group-scroll {
  flex: 1;
  position: relative;
  height: 100%;
  min-width: 0;
}
.group-scroll section {
  min-height: 240px;
  padding-bottom: 12px;
}
.group-scroll h5 {
  position: sticky;
  top: 0;
  padding: 10px;
  margin: 0;
  background: var(--m-bg-color-page);
  font-size: 12px;
}
.group-item {
  display: block;
  width: 100%;
  padding: 12px 10px;
  border: 0;
  border-bottom: 1px solid var(--m-border-level-1-color);
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  text-align: left;
  cursor: pointer;
  font-size: 12px;
}
.browser-groups.indexed {
  flex-direction: row-reverse;
}
.browser-groups.indexed nav {
  width: 28px;
  padding-top: 20px;
  background: var(--m-bg-color-container);
}
.browser-groups.indexed nav button {
  min-height: 28px;
}
.group-dot {
  width: 6px;
  height: 6px;
  background: var(--m-danger-color);
  border-radius: 50%;
}
.group-badge {
  padding: 1px 4px;
  color: white;
  background: var(--m-danger-color);
  border-radius: 8px;
  font-size: 10px;
}
</style>
