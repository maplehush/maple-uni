<template>
  <div class="phone-demo">
    <DemoSection scene-id="form-basic" title="校验与提交"
      ><MForm ref="form" :model="model" :rules="rules"
        ><MFormItem label="用户名" name="username"
          ><BrowserField v-model="model.username" label="表单用户名" /></MFormItem
        ><MFormItem label="手机号" name="phone"
          ><BrowserField v-model="model.phone" label="表单手机号" :maxlength="11" /></MFormItem
        ><MFormItem label="协议" name="agreed"
          ><MCheckbox
            v-model="model.agreed"
            label="同意协议"
            role="checkbox"
            :aria-checked="model.agreed"
            tabindex="0"
            @keydown.space.prevent="model.agreed = !model.agreed" /></MFormItem
      ></MForm>
      <div class="demo-choices">
        <button @click="submit">提交校验</button><button @click="resetForm">重置表单</button>
      </div>
      <p class="demo-caption" role="status">{{ result }}</p></DemoSection
    >
    <DemoSection scene-id="form-layout" title="标签排布"
      ><div class="demo-choices">
        <button @click="layout = 'horizontal'">horizontal</button><button @click="layout = 'vertical'">vertical</button>
      </div>
      <MForm :layout="layout" label-width="60px"
        ><MFormItem label="姓名"><BrowserField v-model="name" label="排布姓名" /></MFormItem></MForm
    ></DemoSection>
    <DemoSection scene-id="form-disabled" title="表单禁用"
      ><label class="demo-field">全局禁用<input type="checkbox" v-model="disabled" aria-label="表单全局禁用" /></label
      ><MForm :disabled="disabled"
        ><MFormItem label="姓名"
          ><BrowserField v-model="disabledName" label="禁用示例姓名" :disabled="disabled" /></MFormItem
        ><MFormItem label="协议"
          ><MCheckbox v-model="disabledAgreed" label="同意协议" :disabled="disabled" /></MFormItem></MForm
    ></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import MForm from '../../../../../packages/maple-uni/components/m-form/m-form.vue';
import MFormItem from '../../../../../packages/maple-uni/components/m-form-item/m-form-item.vue';
import MCheckbox from '../../../../../packages/maple-uni/components/m-checkbox/m-checkbox.vue';
import { onBeforeUnmount, reactive, ref } from 'vue';
import type { MFormExpose, MFormRules } from '../../../../../packages/maple-uni/components/m-form/types';
import BrowserField from '../../components/BrowserField.vue';
const form = ref<MFormExpose>();
const model = reactive({ username: '', phone: '', agreed: false });
const rules: MFormRules = {
  username: [{ required: true, message: '请填写用户名' }],
  phone: [
    { required: true, message: '请填写手机号' },
    { pattern: /^1\d{10}$/, message: '请输入正确的 11 位手机号' },
  ],
  agreed: [{ validator: (value) => value === true || '请同意协议' }],
};
const result = ref('请填写并提交'),
  layout = ref<'horizontal' | 'vertical'>('vertical'),
  name = ref('Maple'),
  disabled = ref(false),
  disabledName = ref('可切换禁用'),
  disabledAgreed = ref(true);
let alive = true;
async function submit() {
  const response = await form.value?.validate();
  if (alive)
    result.value = response?.valid ? `校验通过：${model.username} / ${model.phone}` : '校验失败，请检查错误提示';
}
function resetForm() {
  form.value?.resetFields();
  result.value = '表单已重置';
}
onBeforeUnmount(() => {
  alive = false;
});
</script>
<style scoped lang="scss">
:deep(.m-form-item__label) {
  font-size: 12px;
}
:deep(.m-form-item__control) {
  min-width: 0;
}
</style>
