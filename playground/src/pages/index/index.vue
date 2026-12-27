<template>
  <DemoPage :title="activeTab === 'components' ? 'maple-uni' : '我的'" :is-home="true" :has-tabbar="true">
    <!-- Tab 1：组件（一级分类） -->
    <template v-if="activeTab === 'components'">
      <view class="home-header">
        <text class="home-header__title">组件库</text>
        <text class="home-header__sub"> {{ TOTAL_COMPONENT_COUNT }} 套组件 · {{ DEMO_CATEGORIES.length }} 大分类 </text>
      </view>

      <view class="cat-list">
        <view
          v-for="group in DEMO_CATEGORIES"
          :key="group.key"
          class="cat-card"
          hover-class="cat-card--hover"
          :hover-stay-time="70"
          @click="openCategory(group.key)"
        >
          <view class="cat-card__icon">
            <m-icon :name="group.icon" size="40rpx" color="var(--m-primary-color)" />
          </view>

          <view class="cat-card__body">
            <view class="cat-card__head">
              <text class="cat-card__title">{{ group.title }}</text>
              <text class="cat-card__count">{{ group.items.length }}</text>
            </view>
            <text class="cat-card__desc">{{ group.desc }}</text>
          </view>

          <m-icon name="chevron-right" size="34rpx" color="var(--m-text-color-placeholder)" />
        </view>
      </view>
    </template>

    <!-- Tab 2：我的 -->
    <template v-else>
      <view class="mine-card">
        <view class="mine-card__head">
          <text class="mine-card__title">maple-uni</text>
          <text class="mine-card__sub"> {{ TOTAL_COMPONENT_COUNT }} 套组件 · Uni-app Vue 3 + TS + Sass </text>
        </view>

        <view class="mine-card__divider" />

        <view class="mine-card__stats">
          <view class="mine-card__stat">
            <text class="mine-card__num">{{ DEMO_CATEGORIES.length }}</text>
            <text class="mine-card__label">一级分类</text>
          </view>
          <view class="mine-card__stat">
            <text class="mine-card__num">{{ TOTAL_COMPONENT_COUNT }}</text>
            <text class="mine-card__label">组件套数</text>
          </view>
          <view class="mine-card__stat">
            <text class="mine-card__num">v0.1.0</text>
            <text class="mine-card__label">发包基线</text>
          </view>
        </view>
      </view>

      <text class="mine-section-label">外观设置</text>

      <view class="mine-panel">
        <view class="mine-row">
          <view class="mine-row__info">
            <text class="mine-row__title">暗夜深色模式</text>
            <text class="mine-row__desc">实时切换全站语义 Token 与弹层主题穿透</text>
          </view>
          <m-switch :model-value="theme.state.mode === 'dark'" @update:model-value="theme.toggleMode()" />
        </view>

        <view class="mine-panel__divider" />

        <view class="mine-theme-block">
          <view class="mine-theme-block__head">
            <text class="mine-row__title">主题色</text>
            <text class="mine-theme-block__var">--m-primary-color</text>
          </view>

          <view class="skin-grid">
            <view
              v-for="item in SKIN_LIST"
              :key="item.key"
              :class="['skin-item', { 'skin-item--active': theme.state.skin === item.key }]"
              @click="theme.setSkin(item.key)"
            >
              <view
                :class="['skin-item__ring', { 'skin-item__ring--active': theme.state.skin === item.key }]"
                :style="{ borderColor: theme.state.skin === item.key ? item.color : 'transparent' }"
              >
                <view class="skin-item__dot" :style="{ backgroundColor: item.color }" />
              </view>
              <text class="skin-item__name">{{ item.label }}</text>
            </view>
          </view>
        </view>
      </view>
    </template>

    <m-tabbar v-model="activeTab" :items="tabbarItems" />
  </DemoPage>
</template>

<script setup lang="ts">
import { type MTabbarItem, type MTabbarValue } from 'maple-uni';
import { ref } from 'vue';
import DemoPage from '../../components/DemoPage.vue';
import { DEMO_CATEGORIES, type DemoCategoryKey, TOTAL_COMPONENT_COUNT } from '../../registry';
import { SKIN_LIST, useDemoTheme } from '../../stores/theme';

const theme = useDemoTheme();
const activeTab = ref<MTabbarValue>('components');

const tabbarItems: MTabbarItem[] = [
  { value: 'components', label: '组件', icon: 'layout-grid' },
  { value: 'mine', label: '我的', icon: 'user' },
];

function openCategory(key: DemoCategoryKey) {
  uni.navigateTo({
    url: `/pages/category/index?key=${key}`,
  });
}
</script>

<style lang="scss" scoped>
.home-header {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
  padding: 8rpx 4rpx 4rpx;

  &__title {
    font-size: 48rpx;
    font-weight: 800;
    color: var(--m-text-color-primary);
    line-height: 1.2;
  }

  &__sub {
    font-size: 26rpx;
    color: var(--m-text-color-secondary);
  }
}

.cat-list {
  display: flex;
  flex-direction: column;
  gap: 22rpx;
}

.cat-card {
  padding: 28rpx;
  border-radius: 24rpx;
  background-color: var(--m-bg-color-container);
  border: 2rpx solid var(--m-border-level-1-color);
  box-shadow: 0 4rpx 16rpx rgb(0 0 0 / 3%);
  display: flex;
  align-items: center;
  gap: 24rpx;
  transition: transform var(--m-duration-fast, 160ms) ease;

  &--hover {
    background-color: var(--m-bg-color-secondarycontainer);
    transform: scale(0.99);
  }

  &__icon {
    width: 84rpx;
    height: 84rpx;
    border-radius: 20rpx;
    background-color: var(--m-primary-color-light);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8rpx;
  }

  &__head {
    display: flex;
    align-items: center;
    gap: 12rpx;
  }

  &__title {
    font-size: 32rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__count {
    min-width: 38rpx;
    height: 36rpx;
    padding: 0 12rpx;
    border-radius: var(--m-radius-round);
    background-color: var(--m-bg-color-secondarycontainer);
    color: var(--m-text-color-secondary);
    font-size: 22rpx;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  &__desc {
    font-size: 24rpx;
    color: var(--m-text-color-secondary);
    line-height: 1.4;
  }
}

.mine-card {
  padding: 36rpx 32rpx 32rpx;
  border-radius: 28rpx;
  background: linear-gradient(135deg, var(--m-primary-color) 0%, #0958d9 100%);
  color: #fff;
  box-shadow: 0 16rpx 36rpx rgb(var(--m-primary-rgb) / 28%);

  &__title {
    display: block;
    font-size: 44rpx;
    font-weight: 800;
    line-height: 1.2;
  }

  &__sub {
    display: block;
    margin-top: 10rpx;
    font-size: 24rpx;
    opacity: 0.85;
  }

  &__divider {
    height: 1rpx;
    margin: 28rpx 0 24rpx;
    background-color: rgb(255 255 255 / 22%);
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    text-align: center;
  }

  &__num {
    display: block;
    font-size: 36rpx;
    font-weight: 800;
  }

  &__label {
    display: block;
    margin-top: 6rpx;
    font-size: 22rpx;
    opacity: 0.82;
  }
}

.mine-section-label {
  font-size: 24rpx;
  font-weight: 600;
  color: var(--m-text-color-secondary);
  padding-left: 8rpx;
}

.mine-panel {
  border-radius: 24rpx;
  background-color: var(--m-bg-color-container);
  border: 2rpx solid var(--m-border-level-1-color);
  overflow: hidden;

  &__divider {
    height: 1rpx;
    background-color: var(--m-border-level-1-color);
  }
}

.mine-row {
  padding: 28rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20rpx;

  &__info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8rpx;
  }

  &__title {
    font-size: 30rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__desc {
    font-size: 23rpx;
    color: var(--m-text-color-secondary);
  }
}

.mine-theme-block {
  padding: 28rpx;
  display: flex;
  flex-direction: column;
  gap: 22rpx;

  &__head {
    display: flex;
    align-items: baseline;
    gap: 14rpx;
  }

  &__var {
    font-size: 24rpx;
    color: var(--m-text-color-secondary);
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }
}

.skin-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14rpx;
}

.skin-item {
  padding: 18rpx 6rpx;
  border-radius: 18rpx;
  background-color: var(--m-bg-color-secondarycontainer);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;

  &__ring {
    width: 48rpx;
    height: 48rpx;
    border-radius: 50%;
    border: 3rpx solid transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  &__dot {
    width: 34rpx;
    height: 34rpx;
    border-radius: 50%;
  }

  &__name {
    font-size: 22rpx;
    color: var(--m-text-color-secondary);
  }

  &--active {
    background-color: var(--m-primary-color-light);

    .skin-item__name {
      color: var(--m-primary-color);
      font-weight: 700;
    }
  }
}
</style>
