<template>
  <div class="phone-demo">
    <DemoSection scene-id="dialog-basic" title="常规确认框" desc="点击遮罩也可取消。"
      ><MButton color="primary" @click="openDialog('basic')">打开确认框</MButton></DemoSection
    >
    <DemoSection scene-id="dialog-danger" title="危险操作"
      ><MButton color="danger" @click="openDialog('danger')">删除内容</MButton></DemoSection
    >
    <DemoSection scene-id="dialog-alert" title="单按钮提示框"
      ><MButton color="primary" variant="outlined" @click="openDialog('alert')">查看提示</MButton></DemoSection
    >
    <p class="demo-result" role="status">{{ result }}</p>
    <div v-if="show" class="web-dialog-overlay" @click.self="onOverlayClick">
      <section ref="card" class="web-dialog" role="dialog" :aria-label="title" tabindex="-1" @keydown.tab="onDialogTab">
        <div class="web-dialog__body">
          <h3>{{ title }}</h3>
          <p>{{ content }}</p>
        </div>
        <div class="web-dialog__footer">
          <button v-if="kind !== 'alert'" type="button" @click="finish('取消')">取消</button
          ><button type="button" :class="{ danger: kind === 'danger' }" @click="finish('确认')">
            {{ kind === 'danger' ? '删除' : kind === 'alert' ? '知道了' : '确认' }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import MButton from '../../../../../packages/maple-uni/components/m-button/m-button.vue';
import DemoSection from '../../components/DemoSection.vue';
type DialogKind = 'basic' | 'danger' | 'alert';
const show = ref(false),
  kind = ref<DialogKind>('basic'),
  result = ref('最近操作：尚未操作');
const card = ref<HTMLElement>();
let trigger: HTMLElement | null = null;
const title = computed(() =>
  kind.value === 'danger' ? '删除内容？' : kind.value === 'alert' ? '温馨提示' : '确认操作'
);
const content = computed(() =>
  kind.value === 'danger'
    ? '删除后将无法恢复，请确认是否继续。'
    : kind.value === 'alert'
      ? '你的设置已保存，可继续浏览。'
      : '是否保存本次修改？'
);
function openDialog(value: DialogKind) {
  trigger = document.activeElement as HTMLElement;
  kind.value = value;
  show.value = true;
  nextTick(() => card.value?.querySelector<HTMLButtonElement>('button')?.focus());
}
function finish(action: '确认' | '取消') {
  show.value = false;
  result.value = `最近操作：${action}（${title.value}）`;
  nextTick(() => {
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
  });
}
function onOverlayClick() {
  if (kind.value === 'basic') finish('取消');
}
function onEscape(event: KeyboardEvent) {
  if (show.value && event.key === 'Escape') {
    event.preventDefault();
    finish('取消');
  }
}
function onDialogTab(event: KeyboardEvent) {
  const nodes = card.value?.querySelectorAll<HTMLButtonElement>('button');
  if (!nodes?.length) return;
  if (event.shiftKey && document.activeElement === nodes[0]) {
    event.preventDefault();
    nodes[nodes.length - 1].focus();
  } else if (!event.shiftKey && document.activeElement === nodes[nodes.length - 1]) {
    event.preventDefault();
    nodes[0].focus();
  }
}
onMounted(() => window.addEventListener('keydown', onEscape));
onBeforeUnmount(() => window.removeEventListener('keydown', onEscape));
</script>
<style lang="scss" scoped>
.web-dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 22px;
  background: rgb(0 0 0 / 45%);
}
.web-dialog {
  width: 100%;
  max-width: 300px;
  overflow: hidden;
  border-radius: 14px;
  background: var(--m-bg-color-container);
  box-shadow: 0 10px 28px rgb(0 0 0 / 16%);
  color: var(--m-text-color-primary);
}
.web-dialog__body {
  padding: 24px 20px;
  text-align: center;
}
.web-dialog__body h3 {
  font-size: 17px;
  margin: 0 0 10px;
  font-weight: 700;
}
.web-dialog__body p {
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  color: var(--m-text-color-secondary);
}
.web-dialog__footer {
  display: flex;
  border-top: 1px solid var(--m-border-level-1-color);
}
.web-dialog__footer button {
  flex: 1;
  height: 50px;
  border: 0;
  background: transparent;
  color: var(--m-primary-color);
  font-size: 16px;
}
.web-dialog__footer button + button {
  border-left: 1px solid var(--m-border-level-1-color);
}
.web-dialog__footer button:first-child:not(:last-child) {
  color: var(--m-text-color-secondary);
}
.web-dialog__footer button.danger {
  color: var(--m-danger-color);
}
.web-dialog__footer button:hover {
  background: var(--m-bg-color-secondarycontainer);
}
</style>
