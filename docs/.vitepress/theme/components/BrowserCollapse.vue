<template>
  <div class="browser-collapse">
    <section
      v-for="item in items"
      :key="item.name"
      class="browser-collapse__item"
      :class="{ open: isActive(item.name) }"
    >
      <button :disabled="item.disabled" :aria-expanded="isActive(item.name)" @click="toggle(item.name)">
        <strong>{{ item.title }}</strong
        ><span>{{ item.value }}<MIcon name="chevron-down" aria-hidden="true" /></span>
      </button>
      <div class="browser-collapse__wrapper" :aria-hidden="!isActive(item.name)" :inert="!isActive(item.name)">
        <div>
          <p>{{ item.content }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
import MIcon from '../../../../packages/maple-uni/components/m-icon/m-icon.vue';
const props = defineProps<{
  modelValue: string | string[];
  accordion?: boolean;
  items: { name: string; title: string; value?: string; content: string; disabled?: boolean }[];
}>();
const emit = defineEmits<{ 'update:modelValue': [value: string | string[]] }>();
function isActive(name: string) {
  return Array.isArray(props.modelValue) ? props.modelValue.includes(name) : props.modelValue === name;
}
function toggle(name: string) {
  if (props.accordion) emit('update:modelValue', isActive(name) ? '' : name);
  else {
    const list = Array.isArray(props.modelValue) ? [...props.modelValue] : props.modelValue ? [props.modelValue] : [];
    const index = list.indexOf(name);
    if (index >= 0) list.splice(index, 1);
    else list.push(name);
    emit('update:modelValue', list);
  }
}
</script>
<style scoped lang="scss">
.browser-collapse {
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 8px;
  overflow: hidden;
}
.browser-collapse__item + .browser-collapse__item {
  border-top: 1px solid var(--m-border-level-1-color);
}
.browser-collapse__item > button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 14px 12px;
  border: 0;
  background: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  cursor: pointer;
  font-size: 12px;
}
.browser-collapse__item > button:disabled {
  color: var(--m-text-color-disabled);
}
.browser-collapse__item > button strong {
  font-weight: 500;
}
.browser-collapse__item > button > span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--m-text-color-secondary);
  font-size: 11px;
}
.browser-collapse__item > button:disabled > span {
  color: var(--m-text-color-disabled);
}
.browser-collapse__item :deep(.m-icon) {
  transition: transform 0.25s ease;
}
.browser-collapse__item.open :deep(.m-icon) {
  transform: rotate(180deg);
}
.browser-collapse__wrapper {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s ease;
}
.browser-collapse__item.open .browser-collapse__wrapper {
  grid-template-rows: 1fr;
}
.browser-collapse__wrapper > div {
  overflow: hidden;
  min-height: 0;
}
.browser-collapse__wrapper p {
  margin: 0;
  padding: 0 12px 14px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--m-text-color-secondary);
}
</style>
