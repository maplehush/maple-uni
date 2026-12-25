<template>
  <view :class="['demo-page', isDark ? 'm-theme-dark' : 'm-theme-light']">
    <view class="demo-header">
      <view>
        <text class="demo-title">Maple Uni · Stage 0</text>
        <text class="demo-sub">
          平台: {{ metrics.platform }} · 状态栏 {{ metrics.statusBarHeight }}px · 顶栏 {{ metrics.totalHeight }}px
        </text>
      </view>
      <m-button
        size="small"
        shape="circle"
        variant="light"
        color="primary"
        :icon="isDark ? 'sun' : 'moon'"
        @click="toggleDark"
      />
    </view>

    <view class="demo-card">
      <text class="demo-card__title">01 按钮正交形态（#1677ff）</text>
      <view class="demo-row">
        <m-button color="primary" variant="solid" @click="onPress('主按钮')">实底主钮</m-button>
        <m-button color="primary" variant="outlined">描边</m-button>
        <m-button color="primary" variant="dashed">虚线</m-button>
        <m-button color="primary" variant="light">浅底</m-button>
        <m-button color="primary" variant="text">文字</m-button>
      </view>
    </view>

    <view class="demo-card">
      <text class="demo-card__title">02 语义色、禁用与加载态</text>
      <view class="demo-row">
        <m-button color="success">成功</m-button>
        <m-button color="warning">警告</m-button>
        <m-button color="danger">危险</m-button>
        <m-button color="primary" :loading="submitting" @click="onToggleLoading">
          {{ submitting ? '提交中' : '点我加载' }}
        </m-button>
      </view>
      <view class="demo-row">
        <m-button color="primary" disabled>禁用实底</m-button>
        <m-button color="primary" variant="text" disabled>禁用文字</m-button>
      </view>
      <m-button color="primary" icon="sparkles" block @click="onPress('通栏胶囊')">通栏胶囊按钮</m-button>
    </view>

    <view class="demo-card">
      <text class="demo-card__title">03 Lucide 子集图标（Base64 WOFF2）</text>
      <view class="demo-icons">
        <m-icon name="sparkles" size="42rpx" color="var(--m-primary-color)" />
        <m-icon name="heart" size="42rpx" color="var(--m-danger-color)" />
        <m-icon name="check" size="42rpx" color="var(--m-success-color)" />
        <m-icon name="search" size="42rpx" />
        <m-icon name="settings" size="42rpx" />
        <m-icon name="loader-circle" size="42rpx" :spin="true" color="var(--m-primary-color)" />
      </view>
    </view>

    <view v-if="lastLog" class="demo-log">{{ lastLog }}</view>
  </view>
</template>

<script setup lang="ts">
import { getNavMetrics } from 'maple-uni';
import { ref } from 'vue';

const metrics = getNavMetrics();
const isDark = ref(false);
const submitting = ref(false);
const lastLog = ref('');

function toggleDark() {
  isDark.value = !isDark.value;
}

function onPress(label: string) {
  lastLog.value = `触发点击：${label}`;
}

function onToggleLoading() {
  submitting.value = true;
  lastLog.value = '加载中（期间阻断重复点击）';
  setTimeout(() => {
    submitting.value = false;
    lastLog.value = '加载完成';
  }, 1500);
}
</script>

<style lang="scss" scoped>
.demo-page {
  min-height: 100vh;
  padding: 28rpx;
  box-sizing: border-box;
  background-color: var(--m-bg-color-page);
  color: var(--m-text-color-primary);
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.demo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
}

.demo-title {
  display: block;
  font-size: 36rpx;
  font-weight: 700;
}

.demo-sub {
  display: block;
  margin-top: 6rpx;
  font-size: 22rpx;
  color: var(--m-text-color-secondary);
}

.demo-card {
  padding: 28rpx;
  border-radius: var(--m-radius-large);
  background-color: var(--m-bg-color-container);
  border: 2rpx solid var(--m-border-level-1-color);
  display: flex;
  flex-direction: column;
  gap: 22rpx;

  &__title {
    font-size: 26rpx;
    font-weight: 600;
    color: var(--m-text-color-secondary);
  }
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16rpx;
}

.demo-icons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8rpx 4rpx;
}

.demo-log {
  padding: 18rpx 24rpx;
  border-radius: var(--m-radius-default);
  background-color: var(--m-primary-color-light);
  color: var(--m-primary-color);
  font-size: 24rpx;
  font-weight: 500;
}
</style>
