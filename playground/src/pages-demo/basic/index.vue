<template>
  <DemoPage
    :title="meta.name"
    :subtitle="meta.title"
    :header-title="`${meta.name} ${meta.title}`"
    :header-tag="meta.tag"
    :header-desc="meta.desc"
    :white-canvas="true"
  >
    <!-- Button -->
    <template v-if="id === 'button'">
      <DemoBlock title="语义颜色" index="01">
        <view class="demo-row">
          <m-button color="primary">主色</m-button>
          <m-button color="default">默认</m-button>
          <m-button color="success">成功</m-button>
          <m-button color="warning">警告</m-button>
          <m-button color="danger">危险</m-button>
        </view>
      </DemoBlock>

      <DemoBlock title="按钮形态" index="02">
        <view class="demo-row">
          <m-button color="primary" variant="solid">实底</m-button>
          <m-button color="primary" variant="outlined">描边</m-button>
          <m-button color="primary" variant="dashed">虚线</m-button>
          <m-button color="primary" variant="light">浅底</m-button>
          <m-button color="primary" variant="text">文字</m-button>
        </view>
      </DemoBlock>

      <DemoBlock title="按钮尺寸" index="03">
        <view class="demo-row">
          <m-button color="primary" size="small">小号</m-button>
          <m-button color="primary" size="medium">中号</m-button>
          <m-button color="primary" size="large">大号</m-button>
        </view>
      </DemoBlock>

      <DemoBlock title="按钮形状" index="04">
        <view class="demo-row">
          <m-button color="primary" shape="rectangle">矩形</m-button>
          <m-button color="primary" shape="round">胶囊</m-button>
          <m-button color="primary" shape="circle" icon="sparkles" />
        </view>
      </DemoBlock>

      <DemoBlock title="图标按钮" index="05">
        <view class="demo-row">
          <m-button color="primary" icon="sparkles">带图标</m-button>
          <m-button color="primary" variant="outlined" icon="search">搜索</m-button>
          <m-button color="primary" variant="light" icon="plus">新建</m-button>
        </view>
      </DemoBlock>

      <DemoBlock title="通栏按钮" index="06">
        <m-button color="primary" :block="true">通栏主按钮</m-button>
        <m-button color="primary" variant="outlined" :block="true">通栏描边按钮</m-button>
      </DemoBlock>

      <DemoBlock title="禁用状态" index="07">
        <view class="demo-row">
          <m-button color="primary" :disabled="true">禁用实底</m-button>
          <m-button color="primary" variant="outlined" :disabled="true">禁用描边</m-button>
          <m-button color="primary" variant="text" :disabled="true">禁用文字</m-button>
        </view>
      </DemoBlock>

      <DemoBlock title="加载状态" index="08">
        <view class="demo-row">
          <m-button color="primary" :loading="true">加载中</m-button>
          <m-button color="primary" variant="light" :loading="btnLoading" @click="triggerLoading">
            {{ btnLoading ? '提交中...' : '点击触发加载' }}
          </m-button>
        </view>
      </DemoBlock>
    </template>

    <!-- Icon -->
    <template v-else-if="id === 'icon'">
      <DemoBlock title="基础图标" index="01">
        <view class="demo-row">
          <m-icon name="sparkles" />
          <m-icon name="house" />
          <m-icon name="search" />
          <m-icon name="heart" />
          <m-icon name="settings" />
        </view>
      </DemoBlock>

      <DemoBlock title="图标尺寸" index="02">
        <view class="demo-row">
          <m-icon name="sparkles" size="28rpx" />
          <m-icon name="sparkles" size="40rpx" />
          <m-icon name="sparkles" size="56rpx" />
        </view>
      </DemoBlock>

      <DemoBlock title="图标颜色" index="03">
        <view class="demo-row">
          <m-icon name="heart" size="44rpx" color="var(--m-primary-color)" />
          <m-icon name="heart" size="44rpx" color="var(--m-success-color)" />
          <m-icon name="heart" size="44rpx" color="var(--m-warning-color)" />
          <m-icon name="heart" size="44rpx" color="var(--m-danger-color)" />
        </view>
      </DemoBlock>

      <DemoBlock title="旋转动画" index="04">
        <view class="demo-row">
          <m-icon name="loader-circle" size="42rpx" color="var(--m-primary-color)" :spin="true" />
          <m-icon name="rotate-ccw" size="42rpx" color="var(--m-text-color-secondary)" :spin="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="内置图标一览" index="05">
        <view class="icon-grid">
          <view v-for="name in iconList" :key="name" class="icon-cell">
            <m-icon :name="name" size="42rpx" />
            <text class="icon-cell__name">{{ name }}</text>
          </view>
        </view>
      </DemoBlock>
    </template>

    <!-- Divider -->
    <template v-else-if="id === 'divider'">
      <DemoBlock title="实线与虚线" index="01">
        <m-divider />
        <m-divider :dashed="true" />
      </DemoBlock>

      <DemoBlock title="文案对齐" index="02">
        <m-divider content="左对齐" align="left" />
        <m-divider content="居中对齐" align="center" />
        <m-divider content="右对齐" align="right" />
      </DemoBlock>

      <DemoBlock title="垂直分割线" index="03">
        <view class="demo-row">
          <text>编辑</text>
          <m-divider direction="vertical" />
          <text>分享</text>
          <m-divider direction="vertical" :dashed="true" />
          <text>删除</text>
        </view>
      </DemoBlock>

      <DemoBlock title="自定义颜色" index="04">
        <m-divider content="品牌色分割线" color="var(--m-primary-color)" />
      </DemoBlock>
    </template>

    <!-- Loading -->
    <template v-else-if="id === 'loading'">
      <DemoBlock title="基础加载" index="01">
        <view class="demo-row">
          <m-loading />
          <m-loading text="加载中..." />
        </view>
      </DemoBlock>

      <DemoBlock title="加载尺寸" index="02">
        <view class="demo-row">
          <m-loading size="30rpx" text="小号" />
          <m-loading size="42rpx" text="中号" />
          <m-loading size="56rpx" text="大号" />
        </view>
      </DemoBlock>

      <DemoBlock title="排列方向" index="03">
        <view class="demo-row">
          <m-loading text="水平排列" />
          <m-loading text="垂直排列" :vertical="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="语义颜色" index="04">
        <view class="demo-row">
          <m-loading color="var(--m-primary-color)" />
          <m-loading color="var(--m-success-color)" />
          <m-loading color="var(--m-warning-color)" />
          <m-loading color="var(--m-danger-color)" />
        </view>
      </DemoBlock>
    </template>

    <!-- Transition -->
    <template v-else-if="id === 'transition'">
      <DemoBlock title="双帧安全过渡 · 9 种预设" index="01">
        <text class="demo-sub-tip">点击下方任意预设自动重播入场动效</text>

        <view class="trans-stage">
          <m-transition :show="transShow" :name="transName" :duration="260">
            <view class="trans-card">
              <m-icon name="sparkles" size="46rpx" color="var(--m-primary-color)" />
              <text class="trans-card__name">{{ transName }}</text>
              <text class="trans-card__sub">maple-uni 原生过渡舞台</text>
            </view>
          </m-transition>
        </view>

        <view class="trans-switch-row">
          <text class="trans-switch-row__label">显隐开关</text>
          <m-switch v-model="transShow" />
        </view>

        <view class="trans-grid">
          <view
            v-for="name in TRANSITION_NAMES"
            :key="name"
            :class="['trans-btn', { 'trans-btn--active': transName === name }]"
            @click="playTransition(name)"
          >
            {{ name }}
          </view>
        </view>
      </DemoBlock>
    </template>

    <!-- ConfigProvider -->
    <template v-else-if="id === 'config-provider'">
      <DemoBlock index="01" title="全局深浅色与主题色切换">
        <view class="demo-row">
          <m-button
            v-for="s in SKIN_LIST"
            :key="s.key"
            color="primary"
            :variant="theme.state.skin === s.key ? 'solid' : 'light'"
            @click="theme.setSkin(s.key)"
          >
            {{ s.label }}
          </m-button>
        </view>
        <m-button color="primary" variant="outlined" :block="true" @click="theme.toggleMode()">
          切换为 {{ theme.state.mode === 'dark' ? '浅色模式' : '深色模式' }}
        </m-button>
      </DemoBlock>
    </template>
    <!-- Layout -->
    <template v-else-if="id === 'layout'">
      <!-- 01 基础 24 栅格 -->
      <DemoBlock title="基础 24 栅格" index="01">
        <m-row>
          <m-col :span="24"><view class="col-box">span 24</view></m-col>
        </m-row>
        <m-row>
          <m-col :span="12"><view class="col-box">span 12</view></m-col>
          <m-col :span="12"><view class="col-box col-box--alt">span 12</view></m-col>
        </m-row>
        <m-row>
          <m-col :span="8"><view class="col-box">span 8</view></m-col>
          <m-col :span="8"><view class="col-box col-box--alt">span 8</view></m-col>
          <m-col :span="8"><view class="col-box">span 8</view></m-col>
        </m-row>
        <m-row>
          <m-col :span="6"><view class="col-box">6</view></m-col>
          <m-col :span="6"><view class="col-box col-box--alt">6</view></m-col>
          <m-col :span="6"><view class="col-box">6</view></m-col>
          <m-col :span="6"><view class="col-box col-box--alt">6</view></m-col>
        </m-row>
      </DemoBlock>

      <!-- 02 列间距（gutter） -->
      <DemoBlock title="列间距（gutter=16 / 24）" index="02">
        <m-row :gutter="16">
          <m-col :span="8"><view class="col-box">span 8</view></m-col>
          <m-col :span="8"><view class="col-box col-box--alt">span 8</view></m-col>
          <m-col :span="8"><view class="col-box">span 8</view></m-col>
        </m-row>
        <m-row :gutter="24">
          <m-col :span="12"><view class="col-box">gutter 24</view></m-col>
          <m-col :span="12"><view class="col-box col-box--alt">gutter 24</view></m-col>
        </m-row>
      </DemoBlock>

      <!-- 03 列偏移（offset） -->
      <DemoBlock title="列偏移（offset）" index="03">
        <m-row :gutter="16">
          <m-col :span="6"><view class="col-box">span 6</view></m-col>
          <m-col :span="12" :offset="6"><view class="col-box col-box--alt">span 12 / offset 6</view></m-col>
        </m-row>
        <m-row :gutter="16">
          <m-col :span="12" :offset="6"><view class="col-box">居中偏移 offset 6</view></m-col>
        </m-row>
      </DemoBlock>

      <!-- 04 Flex 水平对齐（justify） -->
      <DemoBlock title="弹性对齐（justify / align）" index="04">
        <m-row :gutter="12" justify="start">
          <m-col :span="6"><view class="col-box">start</view></m-col>
          <m-col :span="6"><view class="col-box col-box--alt">start</view></m-col>
        </m-row>
        <m-row :gutter="12" justify="center">
          <m-col :span="6"><view class="col-box">center</view></m-col>
          <m-col :span="6"><view class="col-box col-box--alt">center</view></m-col>
        </m-row>
        <m-row :gutter="12" justify="end">
          <m-col :span="6"><view class="col-box">end</view></m-col>
          <m-col :span="6"><view class="col-box col-box--alt">end</view></m-col>
        </m-row>
        <m-row :gutter="12" justify="space-between">
          <m-col :span="6"><view class="col-box">between</view></m-col>
          <m-col :span="6"><view class="col-box col-box--alt">between</view></m-col>
        </m-row>
        <m-row :gutter="12" align="center">
          <m-col :span="8"><view class="col-box col-box--tall">垂直对齐</view></m-col>
          <m-col :span="8"><view class="col-box col-box--alt">center</view></m-col>
        </m-row>
      </DemoBlock>

      <!-- 05 混合比例（表单/卡片常见配比） -->
      <DemoBlock title="常见混合比例" index="05">
        <m-row :gutter="16">
          <m-col :span="6"><view class="col-box">左侧 6</view></m-col>
          <m-col :span="18"><view class="col-box col-box--alt">右侧内容 18</view></m-col>
        </m-row>
        <m-row :gutter="16">
          <m-col :span="16"><view class="col-box">主内容 16</view></m-col>
          <m-col :span="8"><view class="col-box col-box--alt">操作区 8</view></m-col>
        </m-row>
      </DemoBlock>
    </template>

    <!-- Link -->
    <template v-else-if="id === 'link'">
      <DemoBlock title="语义颜色" index="01">
        <view class="demo-row">
          <m-link content="主色" theme="primary" />
          <m-link content="默认" theme="default" />
          <m-link content="成功" theme="success" />
          <m-link content="警告" theme="warning" />
          <m-link content="危险" theme="danger" />
        </view>
      </DemoBlock>

      <DemoBlock title="下划线" index="02">
        <view class="demo-row">
          <m-link content="默认无下划线" theme="primary" />
          <m-link content="带下划线链接" theme="primary" :underline="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="图标搭配" index="03">
        <view class="demo-row">
          <m-link content="前置图标" theme="primary" prefix-icon="link" />
          <m-link content="后置外链" theme="primary" suffix-icon="external-link" />
          <m-link
            content="前后双图标"
            theme="primary"
            prefix-icon="link"
            suffix-icon="external-link"
            :underline="true"
          />
        </view>
      </DemoBlock>

      <DemoBlock title="禁用状态" index="04">
        <view class="demo-row">
          <m-link content="禁用主色链接" theme="primary" :disabled="true" />
          <m-link content="禁用带下划线" theme="primary" :underline="true" :disabled="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="页面跳转" index="05">
        <view class="demo-row">
          <m-link
            content="前往按钮演示"
            theme="primary"
            suffix-icon="chevron-right"
            url="/pages-demo/basic/index?id=button"
          />
        </view>
      </DemoBlock>
    </template>
    <template v-else-if="id === 'text'">
      <DemoBlock title="语义颜色" index="01">
        <view class="demo-row">
          <m-text text="默认" />
          <m-text text="次要" type="secondary" />
          <m-text text="主色" type="primary" />
          <m-text text="成功" type="success" />
          <m-text text="警告" type="warning" />
          <m-text text="危险" type="danger" />
        </view>
      </DemoBlock>

      <DemoBlock title="字号与字重" index="02">
        <view class="demo-row">
          <m-text text="24rpx 辅助字号" size="24rpx" />
          <m-text text="28rpx 正文字号" size="28rpx" />
          <m-text text="34rpx 加粗标题" size="34rpx" :bold="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="超出省略" index="03">
        <m-text :lines="1" text="单行超出省略：Maple Uni 是一套轻量、一致的 Uni-app 微信小程序 Vue 3 组件库。" />
        <m-text
          :lines="2"
          type="secondary"
          text="两行超出省略：采用三层语义 CSS Token、Lucide 按需裁剪字体与 easycom 自动引入机制，开箱即用且支持全局深浅色与动态换肤。"
        />
      </DemoBlock>

      <DemoBlock title="金额与手机号脱敏" index="04">
        <view class="demo-row">
          <m-text mode="price" text="199.5" type="danger" :bold="true" />
          <m-text mode="phone" text="13800138000" :encrypt="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="点击复制" index="05">
        <m-text text="MAPLE-UNI-2026" type="primary" :copyable="true" />
      </DemoBlock>
    </template>
  </DemoPage>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app';
import type { MTransitionName } from 'maple-uni';
import { computed, onBeforeUnmount, ref } from 'vue';
import DemoBlock from '../../components/DemoBlock.vue';
import DemoPage from '../../components/DemoPage.vue';
import { findComponentMeta } from '../../registry';
import { SKIN_LIST, useDemoTheme } from '../../stores/theme';

const theme = useDemoTheme();
const id = ref('button');
const meta = computed(() => findComponentMeta('basic', id.value)!);

const btnLoading = ref(false);
const TRANSITION_NAMES: MTransitionName[] = [
  'fade',
  'fade-up',
  'fade-down',
  'zoom',
  'dialog-bounce',
  'slide-up',
  'slide-down',
  'slide-left',
  'slide-right',
];

const transShow = ref(true);
const transName = ref<MTransitionName>('fade-up');
let transTimer: ReturnType<typeof setTimeout> | null = null;

const iconList = [
  'sparkles',
  'house',
  'compass',
  'user',
  'search',
  'settings',
  'check',
  'x',
  'plus',
  'minus',
  'star',
  'heart',
  'chevron-left',
  'chevron-right',
  'sun',
  'moon',
  'eye',
  'eye-off',
  'info',
  'circle-alert',
  'circle-check',
  'circle-x',
  'triangle-alert',
  'inbox',
  'wifi-off',
  'rotate-ccw',
  'loader-circle',
];

onLoad((query) => {
  if (query?.id) id.value = String(query.id);
});

function triggerLoading() {
  btnLoading.value = true;
  setTimeout(() => {
    btnLoading.value = false;
  }, 1400);
}

function playTransition(name: MTransitionName) {
  if (transTimer) clearTimeout(transTimer);
  transName.value = name;
  transShow.value = false;
  transTimer = setTimeout(() => {
    transShow.value = true;
  }, 60);
}

onBeforeUnmount(() => {
  if (transTimer) clearTimeout(transTimer);
});
</script>

<style lang="scss" scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16rpx;
  font-size: 26rpx;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20rpx;
}

.icon-cell {
  padding: 20rpx 8rpx;
  border-radius: var(--m-radius-default);
  background-color: var(--m-bg-color-secondarycontainer);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;

  &__name {
    font-size: 20rpx;
    color: var(--m-text-color-secondary);
  }
}

.trans-stage {
  height: 280rpx;
  border-radius: 24rpx;
  background-color: var(--m-bg-color-secondarycontainer);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.trans-card {
  width: 380rpx;
  padding: 36rpx 24rpx;
  border-radius: 22rpx;
  background-color: var(--m-bg-color-container);
  box-shadow: 0 12rpx 32rpx rgb(0 0 0 / 6%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;

  &__name {
    font-size: 32rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__sub {
    font-size: 22rpx;
    color: var(--m-text-color-secondary);
  }
}

.trans-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8rpx 4rpx;

  &__label {
    font-size: 28rpx;
    color: var(--m-text-color-secondary);
  }
}

.trans-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16rpx;
}

.trans-btn {
  height: 76rpx;
  border-radius: 16rpx;
  border: 2rpx solid var(--m-border-level-1-color);
  background-color: var(--m-bg-color-container);
  color: var(--m-text-color-primary);
  font-size: 24rpx;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;

  &--active {
    background-color: var(--m-primary-color);
    border-color: var(--m-primary-color);
    color: #fff;
  }
}

.demo-sub-tip {
  font-size: 24rpx;
  color: var(--m-text-color-secondary);
}

.col-box {
  &--tall {
    min-height: 96rpx;
  }

  padding: 20rpx 0;
  text-align: center;
  border-radius: var(--m-radius-small);
  background-color: var(--m-primary-color);
  color: #fff;
  font-size: 24rpx;

  &--alt {
    background-color: var(--m-primary-color-light);
    color: var(--m-primary-color);
  }
}
</style>
