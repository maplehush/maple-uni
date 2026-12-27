---
title: Form 表单
description: "`m-form` 与 `m-form-item` 管理字段校验、布局、禁用与重置。"
component: form
---

# Form 表单

`m-form` 与 `m-form-item` 管理字段校验、布局、禁用与重置。

## 基础用法

配置 [easycom](/guide/getting-started) 后直接使用对应标签。数值尺寸除特别标注外使用 rpx，浏览器演示按 2rpx = 1px 换算。

## 代码演示

### 校验与提交

必填、手机号正则与协议自定义校验；错误展示在输入框外部下方。

<DemoCard scene-id="form-basic" title="校验与提交">

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue';
import type { MFormExpose, MFormRules } from 'maple-uni';
const form = ref<MFormExpose>();
const model = reactive({ username: '', phone: '', agreed: false });
const result = ref('');
const rules: MFormRules = {
  username: [{ required: true, message: '请填写用户名' }],
  phone: [{ required: true, message: '请填写手机号' }, { pattern: /^1\d{10}$/, message: '请输入正确的 11 位手机号' }],
  agreed: [{ validator: value => value === true || '请同意协议' }],
};
async function submit() { const response = await form.value?.validate(); result.value = response?.valid ? '校验通过' : '校验失败'; }
function reset() { form.value?.resetFields(); result.value = '表单已重置'; }
</script>
<template>
  <m-form ref="form" :model="model" :rules="rules">
    <m-form-item label="用户名" name="username"><m-input v-model="model.username" /></m-form-item>
    <m-form-item label="手机号" name="phone"><m-input v-model="model.phone" /></m-form-item>
    <m-form-item label="协议" name="agreed"><m-checkbox v-model="model.agreed" label="同意协议" /></m-form-item>
  </m-form>
  <m-button @click="submit">提交校验</m-button><m-button @click="reset">重置表单</m-button>
  <m-text :text="result" />
</template>
```

</DemoCard>

### 标签排布

layout=horizontal / vertical；labelWidth 支持带单位字符串。

<DemoCard scene-id="form-layout" title="标签排布">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const layout = ref<'horizontal' | 'vertical'>('vertical');
const name = ref('Maple');
</script>
<template>
  <m-button @click="layout = layout === 'vertical' ? 'horizontal' : 'vertical'">切换排布</m-button>
  <m-form :layout="layout" label-width="120rpx"><m-form-item label="姓名"><m-input v-model="name" /></m-form-item></m-form>
</template>
```

</DemoCard>

### 表单禁用

表单级 disabled 为 FormItem 禁用样式及指针拦截；同时向原生输入传 disabled 可阻止键盘编辑。

<DemoCard scene-id="form-disabled" title="表单禁用">

```vue
<script setup lang="ts">
import { ref } from 'vue';
const disabled = ref(false);
const name = ref('Maple');
</script>
<template>
  <m-switch v-model="disabled" />
  <m-form :disabled="disabled"><m-form-item label="姓名"><m-input v-model="name" :disabled="disabled" /></m-form-item></m-form>
</template>
```

</DemoCard>

## API

### m-form Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| layout | `MFormLayout` | `'vertical'` | vertical / horizontal 标签布局 |
| disabled | `boolean` | `false` | 禁用交互 |
| model | `Record<string, unknown>` | `{}` | 表单数据对象 |
| rules | `MFormRules` | `{}` | 字段名到规则数组的映射 |
| labelWidth | `string \| number` | `'160rpx'` | 标签宽度，数字默认 rpx |
| labelAlign | `MFormLabelAlign` | `'left'` | left / right / top |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-form Events

无。

### m-form Slots

| 插槽 | 说明 |
| --- | --- |
| default | m-form-item 子项 |

### m-form Expose

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| validate | `() => Promise<{ valid: boolean; errors: Record<string, string> }>` | 校验所有注册字段 |
| resetFields | `(names?: string[]) => void` | 恢复字段注册时的初始值并清除对应错误 |
| clearValidate | `(names?: string[]) => void` | 清除全部或指定字段错误 |

### m-form-item Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| label | `string` | `''` | 标签文案 |
| name | `string` | `''` | 组内值或表单字段名 |
| required | `boolean` | `false` | 显示必填标记；校验仍需规则 |
| labelWidth | `string \| number` | `''` | 标签宽度，数字默认 rpx |
| labelAlign | `MFormLabelAlign` | `undefined` | left / right / top |
| bordered | `boolean` | `true` | 显示分隔边框 |
| customClass | `string` | `''` | 根节点附加类名 |
| customStyle | `string \| CSSProperties` | `''` | 根节点内联样式 |

### m-form-item Events

无。

### m-form-item Slots

| 插槽 | 说明 |
| --- | --- |
| default | 表单控件 |

### m-form-item Expose

无公开实例方法。

### MFormRule 与类型

MFormRules 为 Record<string, MFormRule[]>。规则含 required?:boolean、message?:string、min?:number、max?:number（字符串长度）、pattern?:RegExp、validator?:(value:unknown)=>boolean|string|Promise<boolean|string>。validator 返回 false 或非空字符串表示失败；布尔 false 不属于 required 判定的空值，因此协议需要自定义校验。

MFormLayout 为 vertical / horizontal，MFormLabelAlign 为 left / right / top。clearValidate 仅清理错误，不改数据；resetFields 恢复注册时快照，不等于任意时刻清空。

## 平台差异与注意事项

<PlatformTable :rows="[
  { platform: '微信小程序', status: 'unverified', note: '正式目标平台，本次未做真机验收' },
  { platform: '支付宝小程序', status: 'unverified', note: '正式目标平台，安全区、宿主布局和手势需真机核对' },
  { platform: '浏览器演示', status: 'limited', note: '交互预览；原生测量、路由与触摸行为按文中边界适配' }
]" />

浏览器复用真实 Form/FormItem 校验引擎，HTML 输入适配器负责值更新。FormItem 的 name 关联 model/rules 字段；只有注册的命名字段参与校验和默认 resetFields。尚未提供 validateField 方法，不能直接调用；可从 validate() 的 errors 读取指定字段结果（仍会校验全表）。
