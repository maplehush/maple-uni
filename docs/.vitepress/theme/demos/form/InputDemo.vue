<template>
  <div class="phone-demo">
    <DemoSection scene-id="input-basic" title="双向绑定"
      ><BrowserField v-model="basic" label="基础输入" placeholder="请输入用户名" />
      <p class="demo-caption" role="status">当前值：{{ basic || '空' }}</p></DemoSection
    >
    <DemoSection scene-id="input-variant" title="输入形态"
      ><div class="demo-stack">
        <BrowserField
          v-for="variant in variants"
          :key="variant"
          v-model="values[variant]"
          :label="`${variant} 输入`"
          :placeholder="variant"
          :variant="variant"
        /></div
    ></DemoSection>
    <DemoSection scene-id="input-clearable" title="一键清空"
      ><BrowserField v-model="clearable" label="可清空输入" clearable
    /></DemoSection>
    <DemoSection scene-id="input-password" title="密码输入"
      ><BrowserField v-model="password" label="密码输入" password
    /></DemoSection>
    <DemoSection scene-id="input-error" title="错误提示"
      ><BrowserField
        v-model="phone"
        label="手机号输入"
        placeholder="请输入 11 位手机号"
        :error="phone && !/^1\d{10}$/.test(phone) ? '请输入正确的 11 位手机号' : ''"
    /></DemoSection>
  </div>
</template>
<script setup lang="ts">
import DemoSection from '../../components/DemoSection.vue';
import { reactive, ref } from 'vue';
import BrowserField from '../../components/BrowserField.vue';
const basic = ref(''),
  clearable = ref('可清空内容'),
  password = ref('maple123'),
  phone = ref('123');
const variants = ['outlined', 'filled', 'underlined', 'borderless'] as const;
const values = reactive({ outlined: '', filled: '', underlined: '', borderless: '' });
</script>
