<template>
  <DemoPage
    :title="meta.name"
    :subtitle="meta.title"
    :header-title="`${meta.name} ${meta.title}`"
    :header-tag="meta.tag"
    :header-desc="meta.desc"
    :white-canvas="true"
  >
    <!-- Cell -->
    <template v-if="id === 'cell'">
      <DemoBlock title="基础单元格" index="01">
        <m-cell-group>
          <m-cell title="单行标题" value="右侧内容" />
          <m-cell title="带描述标题" description="辅助说明信息" value="详情" />
        </m-cell-group>
      </DemoBlock>

      <DemoBlock title="左侧图标" index="02">
        <m-cell-group>
          <m-cell title="主题设置" icon="sparkles" :is-link="true" />
          <m-cell title="个人资料" icon="user" :is-link="true" />
        </m-cell-group>
      </DemoBlock>

      <DemoBlock title="卡片分组（inset）" index="03">
        <m-cell-group :inset="true">
          <m-cell title="账号与安全" :is-link="true" />
          <m-cell title="关于 Maple Uni" value="v0.1.0" :is-link="true" />
        </m-cell-group>
      </DemoBlock>

      <DemoBlock title="自定义右侧插槽" index="04">
        <m-cell-group :inset="true">
          <m-cell title="消息提醒">
            <m-switch v-model="cellSwitch" size="small" />
          </m-cell>
          <m-cell title="版本状态">
            <m-tag theme="success" size="small">最新版</m-tag>
          </m-cell>
        </m-cell-group>
      </DemoBlock>
    </template>

    <!-- Tag -->
    <template v-else-if="id === 'tag'">
      <DemoBlock title="语义颜色" index="01">
        <view class="demo-row">
          <m-tag theme="default">默认</m-tag>
          <m-tag theme="primary">主色</m-tag>
          <m-tag theme="success">成功</m-tag>
          <m-tag theme="warning">警告</m-tag>
          <m-tag theme="danger">危险</m-tag>
        </view>
      </DemoBlock>

      <DemoBlock title="视觉形态" index="02">
        <view class="demo-row">
          <m-tag theme="primary" variant="light">浅底</m-tag>
          <m-tag theme="primary" variant="solid">实心</m-tag>
          <m-tag theme="primary" variant="outline">描边</m-tag>
        </view>
      </DemoBlock>

      <DemoBlock title="标签尺寸" index="03">
        <view class="demo-row">
          <m-tag theme="primary" size="small">小号</m-tag>
          <m-tag theme="primary" size="medium">中号</m-tag>
          <m-tag theme="primary" size="large">大号</m-tag>
        </view>
      </DemoBlock>

      <DemoBlock title="标签形状" index="04">
        <view class="demo-row">
          <m-tag theme="primary" :round="false">圆角矩形</m-tag>
          <m-tag theme="primary" :round="true">全圆角胶囊</m-tag>
        </view>
      </DemoBlock>

      <DemoBlock title="可关闭标签" index="05">
        <view class="demo-row">
          <m-tag v-if="tagClosableVisible" theme="primary" :closable="true" @close="tagClosableVisible = false">
            点击关闭
          </m-tag>
          <m-button v-else size="small" variant="light" color="primary" @click="tagClosableVisible = true">
            恢复标签
          </m-button>
        </view>
      </DemoBlock>
    </template>

    <!-- Badge -->
    <template v-else-if="id === 'badge'">
      <DemoBlock title="红点徽标" index="01">
        <view class="demo-row">
          <m-badge :dot="true"><view class="demo-box" /></m-badge>
          <m-badge :dot="true" color="var(--m-primary-color)"><view class="demo-box" /></m-badge>
          <m-badge :dot="true" color="var(--m-success-color)"><view class="demo-box" /></m-badge>
        </view>
      </DemoBlock>

      <DemoBlock title="数字与封顶" index="02">
        <view class="demo-row">
          <m-badge :count="8"><view class="demo-box" /></m-badge>
          <m-badge :count="99"><view class="demo-box" /></m-badge>
          <m-badge :count="128" :max-count="99"><view class="demo-box" /></m-badge>
        </view>
      </DemoBlock>

      <DemoBlock title="自定义文案" index="03">
        <view class="demo-row">
          <m-badge count="NEW"><view class="demo-box" /></m-badge>
          <m-badge count="热"><view class="demo-box" /></m-badge>
        </view>
      </DemoBlock>

      <DemoBlock title="独立使用" index="04">
        <view class="demo-row">
          <m-badge :count="6" />
          <m-badge :count="99" color="var(--m-primary-color)" />
          <m-badge count="VIP" color="var(--m-warning-color)" />
        </view>
      </DemoBlock>
    </template>

    <!-- Image -->
    <template v-else-if="id === 'image'">
      <DemoBlock title="加载成功与点击预览" index="01">
        <view class="image-gallery">
          <m-image
            v-for="src in galleryImages"
            :key="src"
            :src="src"
            width="100%"
            height="220rpx"
            :preview="true"
            :preview-list="galleryImages"
            :show-menu-by-longpress="true"
            :webp="true"
            :lazy-load="true"
            :fade-show="true"
          />
        </view>
        <text class="demo-tip">点击任意图片，可左右滑动预览全部 6 张</text>
      </DemoBlock>
      <DemoBlock title="加载中与加载失败兜底" index="02">
        <view class="demo-row">
          <m-image
            :key="loadingImageVersion"
            :src="`https://picsum.photos/seed/maple-loading-${loadingImageVersion}/1600/1200`"
            width="180rpx"
            height="180rpx"
          />
          <m-image src="/static/missing-image.png" width="180rpx" height="180rpx" />
          <m-image width="180rpx" height="180rpx"
            ><template #error><text class="demo-tip">暂无图片</text></template></m-image
          >
        </view>
        <m-button size="small" variant="light" color="primary" @click="loadingImageVersion += 1"
          >重新加载，查看微光占位</m-button
        >
      </DemoBlock>
      <DemoBlock title="常用裁剪模式与圆形头像" index="03">
        <view class="demo-row">
          <view v-for="mode in imageModes" :key="mode" class="image-mode">
            <m-image :src="galleryImages[0]" :mode="mode" width="160rpx" height="160rpx" />
            <text class="demo-tip">{{ mode }}</text>
          </view>
          <m-image :src="galleryImages[1]" width="160rpx" height="160rpx" :round="true" />
        </view>
      </DemoBlock>
    </template>

    <!-- Avatar -->
    <template v-else-if="id === 'avatar'">
      <DemoBlock title="尺寸与形状" index="01">
        <view class="demo-row"
          ><m-avatar size="small" text="S" /><m-avatar size="medium" text="M" /><m-avatar
            size="large"
            text="L" /><m-avatar shape="square" text="方"
        /></view>
      </DemoBlock>
      <DemoBlock title="图片与裂图兜底" index="02">
        <view class="demo-row"
          ><m-avatar :src="galleryImages[0]" /><m-avatar src="/static/missing-avatar.png" text="枫" /><m-avatar
            src="/static/missing-avatar.png"
            icon="user"
        /></view>
      </DemoBlock>
      <DemoBlock title="头像组" index="03">
        <m-avatar-group :items="avatarItems" :max="avatarMax" :cascading="avatarCascading" />
        <view class="demo-row"
          ><text class="demo-tip">最多展示</text><m-stepper v-model="avatarMax" :min="1" :max="avatarItems.length"
        /></view>
        <view class="demo-row"
          ><m-button
            size="small"
            variant="light"
            color="primary"
            @click="avatarCascading = avatarCascading === 'right-up' ? 'left-up' : 'right-up'"
            >切换叠放方向</m-button
          ><text class="demo-tip">{{ avatarCascading === 'left-up' ? '左侧在上' : '右侧在上' }}</text></view
        >
      </DemoBlock>
    </template>

    <!-- Progress -->
    <template v-else-if="id === 'progress'">
      <DemoBlock title="线形与语义状态" index="01">
        <m-progress :percentage="progressVal" />
        <m-progress :percentage="100" status="success" />
        <m-progress :percentage="55" status="warning" stroke-width="8rpx" />
        <m-progress :percentage="35" status="danger" stroke-width="20rpx" />
      </DemoBlock>
      <DemoBlock title="环形与自定义尺寸" index="02">
        <view class="demo-row">
          <m-progress type="circle" :percentage="progressVal" size="128rpx" stroke-width="10rpx" />
          <m-progress type="circle" :percentage="progressVal" status="success" />
          <m-progress type="circle" :percentage="progressVal" size="220rpx" stroke-width="20rpx" color="#7c3aed"
            ><text class="demo-tip">已完成 {{ progressVal }}%</text></m-progress
          >
        </view>
        <view class="demo-row">
          <m-button size="small" variant="light" color="primary" @click="progressVal = Math.max(0, progressVal - 10)"
            >-10%</m-button
          >
          <m-button size="small" variant="outlined" color="primary" @click="progressVal = 0">重置</m-button>
          <m-button size="small" color="primary" @click="progressVal = Math.min(100, progressVal + 10)">+10%</m-button>
        </view>
      </DemoBlock>
    </template>

    <!-- Collapse -->
    <template v-else-if="id === 'collapse'">
      <DemoBlock index="01" title="多项展开">
        <m-collapse v-model="collapseMultiple">
          <m-collapse-item name="1" title="什么是 Maple Uni？" value="查看详情"
            >Maple Uni 是面向微信与支付宝小程序的轻量 Vue 3 组件库，采用 easycom 按需自动引入。</m-collapse-item
          >
          <m-collapse-item name="2" title="如何切换主题色？" value="查看详情"
            >通过外层 m-config-provider 传入 theme 与 themeVars 即可全局换肤并自动穿透 root-portal。</m-collapse-item
          >
          <m-collapse-item name="3" title="禁用面板" value="暂不可用" :disabled="true">不可展开</m-collapse-item>
        </m-collapse>
      </DemoBlock>
      <DemoBlock index="02" title="手风琴模式">
        <m-collapse v-model="collapseVal" :accordion="true">
          <m-collapse-item name="1" title="账号与安全" value="查看详情"
            >支持账号设置、登录设备管理与安全验证。</m-collapse-item
          >
          <m-collapse-item name="2" title="消息设置" value="查看详情"
            >支持站内通知与消息提醒偏好设置。同时展开另一个面板时，当前面板自动收起。</m-collapse-item
          >
          <m-collapse-item name="3" title="关于 Maple Uni">统一主题变量，支持浅色与深色模式。</m-collapse-item>
        </m-collapse>
      </DemoBlock>
    </template>

    <!-- CountDown -->
    <template v-else-if="id === 'count-down'">
      <DemoBlock index="01" title="基础与毫秒级">
        <m-count-down :time="26 * 3600000 + 12345" format="DD 天 HH:mm:ss" />
        <m-count-down :time="3600000" format="HH:mm:ss.SSS" :millisecond="true" />
      </DemoBlock>
      <DemoBlock index="02" title="方块与圆角风格">
        <m-count-down :time="3600000" theme="square" />
        <m-count-down :time="3600000" theme="round" />
      </DemoBlock>
      <DemoBlock index="03" title="开始 / 暂停 / 重置">
        <m-count-down ref="countDownRef" :time="60000" :auto-start="false" :millisecond="true" format="mm:ss.SS" />
        <view class="demo-row">
          <m-button size="small" color="primary" @click="countDownRef?.start()">开始</m-button>
          <m-button size="small" variant="light" color="primary" @click="countDownRef?.pause()">暂停</m-button>
          <m-button size="small" variant="outlined" color="primary" @click="countDownRef?.reset()">重置</m-button>
        </view>
      </DemoBlock>
    </template>

    <!-- Grid -->
    <template v-else-if="id === 'grid'">
      <DemoBlock index="01" title="4 列宫格（带角标与红点）">
        <m-grid :column="4">
          <m-grid-item icon="sparkles" text="精选" />
          <m-grid-item icon="heart" text="收藏" :dot="true" />
          <m-grid-item icon="compass" text="发现" :badge="5" />
          <m-grid-item icon="settings" text="设置" />
        </m-grid>
      </DemoBlock>
      <DemoBlock index="02" title="间距卡片宫格（gutter=16）">
        <m-grid :column="3" :gutter="16">
          <m-grid-item icon="house" text="首页" />
          <m-grid-item icon="search" text="搜索" />
          <m-grid-item icon="user" text="我的" />
        </m-grid>
      </DemoBlock>
    </template>
    <template v-else-if="id === 'swiper'">
      <DemoBlock index="01" title="圆点指示器"><m-swiper :list="swiperImages" :preview="true" /></DemoBlock>
      <DemoBlock index="02" title="数字指示器"
        ><m-swiper :list="swiperImages" indicator="fraction" :preview="true"
      /></DemoBlock>
    </template>
    <template v-else-if="id === 'scroll-list'">
      <DemoBlock index="01" title="横向卡片与联动指示条">
        <m-scroll-list direction="horizontal"
          ><view v-for="n in 8" :key="n" class="scroll-card">卡片 {{ n }}</view></m-scroll-list
        >
      </DemoBlock>
      <DemoBlock index="02" title="纵向滚动容器">
        <m-scroll-list height="360rpx"
          ><view v-for="n in 12" :key="n" class="scroll-row">列表条目 {{ n }}</view></m-scroll-list
        >
      </DemoBlock>
    </template>
    <template v-else-if="id === 'album'">
      <DemoBlock index="01" title="单图宽幅"><m-album :urls="albumUrls.slice(0, 1)" /></DemoBlock>
      <DemoBlock index="02" title="四图宫格"><m-album :urls="albumUrls.slice(0, 4)" /></DemoBlock>
      <DemoBlock index="03" title="九宫格与溢出计数"><m-album :urls="albumUrls" :max-count="9" /></DemoBlock>
    </template>
    <template v-else-if="id === 'watermark'">
      <DemoBlock index="01" title="局部旋转水印">
        <m-watermark content="Maple Uni" sub-content="组件演示" :columns="2" :rows="3"
          ><view class="watermark-stage"
            ><m-button color="primary" @click="watermarkClicks += 1">点击次数：{{ watermarkClicks }}</m-button></view
          ></m-watermark
        >
      </DemoBlock>
      <DemoBlock index="02" title="全屏水印"
        ><m-switch v-model="fullWatermark" /><m-watermark v-if="fullWatermark" content="Maple Uni" :full-page="true"
      /></DemoBlock>
    </template>
    <!-- PagingList -->
    <template v-else-if="id === 'paging-list'">
      <view class="paging-grid">
        <view
          v-for="scene in PAGING_SCENES"
          :key="scene.path"
          class="paging-scene-card"
          hover-class="paging-scene-card--hover"
          @click="goPagingScene(scene.path)"
        >
          <view class="paging-scene-card__top">
            <text class="paging-scene-card__idx">{{ scene.index }}</text>
            <m-icon name="chevron-right" size="30rpx" color="var(--m-text-color-placeholder)" />
          </view>
          <text class="paging-scene-card__title">{{ scene.title }}</text>
          <text class="paging-scene-card__desc">{{ scene.desc }}</text>
        </view>
      </view>
    </template>
  </DemoPage>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app';
import type { MAvatarCascading, MCollapseModelValue, MCountDownExpose, MImageMode } from 'maple-uni';
import { computed, ref } from 'vue';
import DemoBlock from '../../components/DemoBlock.vue';
import DemoPage from '../../components/DemoPage.vue';
import { findComponentMeta } from '../../registry';

const progressVal = ref(65);
const collapseVal = ref<MCollapseModelValue>('1');
const collapseMultiple = ref<MCollapseModelValue>(['1', '2']);
const avatarMax = ref(3);
const avatarCascading = ref<MAvatarCascading>('right-up');
const galleryImages = Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/maple-gallery-${i}/480/360`);
const imageModes: MImageMode[] = ['aspectFill', 'aspectFit', 'scaleToFill', 'center'];
const loadingImageVersion = ref(0);
const countDownRef = ref<MCountDownExpose | null>(null);

const id = ref('cell');
const meta = computed(() => findComponentMeta('display', id.value)!);

onLoad((query) => {
  if (query?.id) id.value = query.id === 'avatar-group' ? 'avatar' : String(query.id);
});
const avatarItems = [{ text: '枫' }, { text: 'MU' }, { icon: 'user' }, { text: 'A' }, { text: 'B' }];
const swiperImages = [
  'https://picsum.photos/800/400',
  'https://picsum.photos/801/400',
  'https://picsum.photos/802/400',
];
const albumUrls = Array.from({ length: 12 }, (_, index) => `https://picsum.photos/seed/maple-${index}/480/360`);
const watermarkClicks = ref(0);
const fullWatermark = ref(false);
const tagClosableVisible = ref(true);
const cellSwitch = ref(true);

const PAGING_SCENES = [
  { index: '01', title: '全屏三段式', desc: '独立刷新与分页开关、三款刷新头', path: 'full-viewport' },
  { index: '02', title: '多 Tab 独立滚动', desc: '推荐 / 收藏各自分页，切换保留位置', path: 'multi-tab' },
  { index: '03', title: '七态演练', desc: '骨架、空态、异常与重载过渡', path: 'seven-states' },
  { index: '04', title: '毛玻璃透底顶栏', desc: '悬浮刷新胶囊与横幅动态避让', path: 'glass-header' },
];
function goPagingScene(path: string) {
  uni.navigateTo({ url: `/pages-demo/display/paging-scenes/${path}` });
}
</script>

<style lang="scss" scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24rpx;
}

.demo-box {
  width: 72rpx;
  height: 72rpx;
  border-radius: var(--m-radius-default);
  background-color: var(--m-bg-color-secondarycontainer);
}

.demo-tip {
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
}

.scroll-card {
  width: 220rpx;
  height: 180rpx;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--m-radius-default);
  background-color: var(--m-primary-color-light);
  color: var(--m-primary-color);
  font-size: 28rpx;
}

.scroll-row {
  padding: 24rpx 28rpx;
  border-bottom: 1rpx solid var(--m-border-level-1-color);
  font-size: 26rpx;
}

.watermark-stage {
  height: 480rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--m-bg-color-secondarycontainer);
}

.list-row {
  padding: 28rpx 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 28rpx;
  border-bottom: 1rpx solid var(--m-border-level-1-color);
}

.image-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20rpx;
}

.image-mode {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.paging-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24rpx;
}

.paging-scene-card {
  padding: 28rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  border: 2rpx solid var(--m-border-level-1-color);
  border-radius: 24rpx;
  background-color: var(--m-bg-color-container);

  &--hover {
    opacity: 0.72;
  }

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__idx {
    color: var(--m-primary-color);
    font-size: 30rpx;
    font-weight: 700;
  }

  &__title {
    font-size: 30rpx;
    font-weight: 700;
  }

  &__desc {
    font-size: 24rpx;
    line-height: 1.6;
    color: var(--m-text-color-secondary);
  }
}
</style>
