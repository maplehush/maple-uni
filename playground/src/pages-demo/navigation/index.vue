<template>
  <DemoPage
    :title="meta.name"
    :subtitle="meta.title"
    :header-title="`${meta.name} ${meta.title}`"
    :header-tag="meta.tag"
    :header-desc="meta.desc"
    :white-canvas="true"
  >
    <!-- Navbar -->
    <template v-if="id === 'navbar'">
      <m-notice-bar
        theme="primary"
        :wrapable="true"
        content="预览说明：下方状态栏与右上角胶囊（••• ⊙）仅用于模拟微信小程序系统环境，演示 Navbar 的安全区与胶囊避让，并非组件自带元素。"
      />

      <DemoBlock title="居中标题与右侧操作" index="01">
        <DemoNavFrame>
          <m-navbar
            :custom-style="{ paddingRight: '196rpx' }"
            title="页面标题"
            variant="solid"
            :fixed="false"
            :safe-area-inset-top="false"
            :left-arrow="true"
            left-text="返回"
          >
            <template #right><text class="nav-save-btn" @click="showStageToast('已保存')">保存</text></template>
          </m-navbar>
        </DemoNavFrame>
      </DemoBlock>

      <DemoBlock title="左对齐与副标题" index="02">
        <DemoNavFrame>
          <m-navbar
            :custom-style="{ paddingRight: '196rpx' }"
            title="Maple Uni"
            subtitle="Vue 3 跨端组件库"
            title-align="left"
            variant="solid"
            :fixed="false"
            :safe-area-inset-top="false"
          />
        </DemoNavFrame>
      </DemoBlock>

      <DemoBlock title="左侧双键胶囊" index="03">
        <DemoNavFrame>
          <m-navbar
            :custom-style="{ paddingRight: '196rpx' }"
            title="商品详情"
            variant="solid"
            :fixed="false"
            :safe-area-inset-top="false"
            :left-capsule="true"
          />
        </DemoNavFrame>
      </DemoBlock>

      <DemoBlock title="自定义品牌背景" index="04">
        <DemoNavFrame :dark="true" bg="#1677ff">
          <m-navbar
            :custom-style="{ paddingRight: '196rpx' }"
            title="品牌主题栏"
            background="#1677ff"
            title-color="#ffffff"
            :bordered="false"
            :fixed="false"
            :safe-area-inset-top="false"
            :left-capsule="true"
          />
        </DemoNavFrame>
      </DemoBlock>

      <DemoBlock title="内嵌搜索框（title 置空释放槽位）" index="05">
        <DemoNavFrame>
          <m-navbar
            :custom-style="{ paddingRight: '196rpx' }"
            title=""
            variant="solid"
            :fixed="false"
            :safe-area-inset-top="false"
            :left-arrow="true"
          >
            <template #title>
              <view class="nav-mock-search">搜索组件或关键词</view>
            </template>
          </m-navbar>
        </DemoNavFrame>
      </DemoBlock>
      <DemoBlock title="暗夜黑底与右侧操作" index="06">
        <DemoNavFrame :dark="true" bg="#14181f"
          ><m-navbar
            title="暗夜主题栏"
            background="#14181f"
            title-color="#ffffff"
            :bordered="false"
            :fixed="false"
            :safe-area-inset-top="false"
            :left-arrow="true"
            :custom-style="{ paddingRight: '196rpx' }"
            ><template #right
              ><m-link
                content="保存"
                custom-style="color: #fff;"
                @click="showStageToast('已保存')" /></template></m-navbar
        ></DemoNavFrame>
      </DemoBlock>
    </template>

    <!-- Steps -->
    <template v-else-if="id === 'steps'">
      <DemoBlock title="水平步骤（免手写 index）" index="01"
        ><m-steps :current="stepCurrent"
          ><m-step-item title="提交订单" /><m-step-item title="支付确认" /><m-step-item title="发货配送" /></m-steps
        ><m-button color="primary" size="small" variant="light" @click="stepCurrent = (stepCurrent + 1) % 4"
          >下一步（{{ stepCurrent }}）</m-button
        ></DemoBlock
      >
      <DemoBlock title="垂直步骤" index="02"
        ><m-steps :current="1" direction="vertical"
          ><m-step-item title="已下单" description="订单已提交" /><m-step-item
            title="运输中"
            description="包裹已到达杭州分拨中心" /><m-step-item title="待签收" description="预计明日送达" /></m-steps
      ></DemoBlock>
      <DemoBlock title="简约圆点（dot）" index="03"
        ><m-steps :current="1" theme="dot"
          ><m-step-item title="提交" /><m-step-item title="处理" /><m-step-item title="完成" /></m-steps
      ></DemoBlock>
      <DemoBlock title="异常态" index="04"
        ><m-steps :current="1" status="error"
          ><m-step-item title="提交" /><m-step-item title="处理失败" /><m-step-item title="完成" /></m-steps
      ></DemoBlock>
      <DemoBlock title="可点击切换" index="05"
        ><m-steps v-model:current="clickableStep" :clickable="true"
          ><m-step-item title="步骤一" /><m-step-item v-if="dynamicStep" title="动态步骤" /><m-step-item
            title="步骤二" /><m-step-item title="步骤三" /></m-steps
        ><m-switch v-model="dynamicStep" /><text class="demo-tip"
          >点击步骤切换；开关控制动态子项，当前：{{ clickableStep }}</text
        ></DemoBlock
      >
    </template>

    <!-- BackTop -->
    <template v-else-if="id === 'back-top'">
      <DemoBlock title="形态、配色与动画切换" index="01">
        <m-segmented v-model="btShape" :options="btShapeOptions" size="small" />
        <m-segmented v-model="btTheme" :options="btThemeOptions" size="small" />
        <m-segmented v-model="btAnim" :options="btAnimOptions" size="small" />
      </DemoBlock>

      <DemoBlock title="局部滚动容器真实回顶（下滑超过 120px 浮现）" index="02" :card="true">
        <view class="backtop-stage">
          <scroll-view
            class="backtop-scroll"
            :scroll-y="true"
            :scroll-top="scrollTopTarget"
            :scroll-with-animation="true"
            @scroll="onStageScroll"
          >
            <view v-for="n in 24" :key="n" class="backtop-row">滚动测试条目 #{{ n }}</view>
          </scroll-view>
          <m-back-top
            :scroll-top="stageScrollTop"
            :visibility-height="120"
            :fixed="false"
            :theme="btTheme"
            :transition="btAnim"
            :text="btShape === 'pill' ? '顶部' : ''"
            right="24rpx"
            bottom="24rpx"
            @click="scrollToStageTop"
          />
        </view>
      </DemoBlock>
      <DemoBlock title="整页滚动回顶" index="03">
        <text class="demo-sub-tip">向下滚动超过 240px 后，点击页面右下角按钮回顶。</text>
        <view v-for="n in 12" :key="n" class="sticky-card">整页滚动测试卡片 #{{ n }}</view>
      </DemoBlock>
      <m-back-top
        :fixed="true"
        :scroll-top="pageScrollTop"
        :visibility-height="240"
        :theme="btTheme"
        :text="btShape === 'pill' ? '顶部' : ''"
        :transition="btAnim"
      />
    </template>
    <template v-else-if="id === 'tabbar'">
      <DemoBlock title="基础图文（数组配置）" index="01">
        <m-tabbar
          v-model="barVal"
          :items="barItems"
          :fixed="false"
          :safe-area-inset-bottom="false"
          @reclick="onTabReclick"
        />
      </DemoBlock>

      <DemoBlock title="悬浮胶囊形态（floating）" index="02">
        <m-tabbar
          v-model="barVal"
          :items="barItems"
          variant="floating"
          :fixed="false"
          :safe-area-inset-bottom="false"
          @reclick="onTabReclick"
        />
      </DemoBlock>

      <DemoBlock title="自定义激活色与插槽子项（点击当前项触发 reclick）" index="03">
        <m-tabbar
          v-model="barSlotVal"
          active-color="#fa541c"
          :fixed="false"
          :safe-area-inset-bottom="false"
          @reclick="onTabReclick"
        >
          <m-tabbar-item value="home" label="首页" icon="house" />
          <m-tabbar-item value="explore" label="发现" icon="compass" :dot="true" />
          <m-tabbar-item value="mine" label="我的" icon="user" :badge="9" />
          <m-tabbar-item value="off" label="禁用" icon="settings" :disabled="true" />
        </m-tabbar>
      </DemoBlock>
    </template>
    <template v-else-if="id === 'fab'">
      <DemoBlock title="悬浮按钮形态" index="01"
        ><m-segmented v-model="fabMode" :options="fabModeOptions" /><text class="demo-tip"
          >拖动按钮后松手贴边；菜单模式点击按钮展开操作。</text
        ></DemoBlock
      >
      <m-fab
        :key="String(fabMode)"
        :text="fabMode === 'pill' ? '新建' : ''"
        :actions="fabMode === 'menu' ? fabActions : []"
        @click="onFabClick"
        @select="onFabSelect"
      />
    </template>
    <template v-else-if="id === 'sticky'">
      <DemoBlock title="长页面吸顶" index="01">
        <text class="demo-sub-tip">上滑后吸附在导航栏下方</text>

        <m-sticky :use-navbar-offset="true" @change="onStickyChange">
          <view class="sticky-bar">
            <text> {{ stickyFixed ? '已吸附在导航栏下方' : '继续向上滑动' }} · offset-top: {{ navHeight }}px </text>
          </view>
        </m-sticky>

        <view class="sticky-list">
          <view v-for="n in 18" :key="n" class="sticky-card">长列表内容 #{{ n }}</view>
        </view>
      </DemoBlock>
    </template>
    <template v-else-if="id === 'dropdown-menu'">
      <DemoBlock title="基础单选筛选" index="01">
        <view class="dropdown-full-bleed"
          ><m-dropdown-menu
            ><m-dropdown-item v-model="productFilter" :options="productOptions" /><m-dropdown-item
              v-model="sortFilter"
              :options="sortOptions" /></m-dropdown-menu
        ></view>
        <text class="demo-tip">当前筛选：{{ productFilter }} / {{ sortFilter }}</text>
      </DemoBlock>
      <DemoBlock title="自定义筛选插槽与 close()" index="02">
        <view class="dropdown-full-bleed"
          ><m-dropdown-menu
            ><m-dropdown-item ref="customDropdownRef" title="自定义筛选"
              ><view class="custom-panel"
                ><m-switch v-model="filterInStock" /><text class="demo-tip">仅看有货</text
                ><view class="demo-actions"
                  ><m-button size="small" color="primary" variant="light" @click="filterInStock = false">重置</m-button
                  ><m-button size="small" color="primary" @click="confirmCustomFilter">确认</m-button></view
                ></view
              ></m-dropdown-item
            ></m-dropdown-menu
          ></view
        >
      </DemoBlock>
      <DemoBlock title="向上展开与禁用项" index="03">
        <view class="dropdown-up-stage"
          ><view class="dropdown-full-bleed"
            ><m-dropdown-menu direction="up"
              ><m-dropdown-item v-model="productFilter" :options="productOptions" /><m-dropdown-item
                title="禁用菜单"
                :disabled="true" /></m-dropdown-menu></view
        ></view>
      </DemoBlock>
    </template>
    <template v-else-if="id === 'side-bar'">
      <DemoBlock title="基础侧边栏与圆角衔接" index="01"
        ><view class="sidebar-stage"
          ><m-side-bar v-model="sideValue"
            ><m-side-bar-item value="hot" label="热门" :badge="6" /><m-side-bar-item
              value="new"
              label="新品"
              :dot="true" /><m-side-bar-item value="off" label="禁用" :disabled="true" /></m-side-bar
          ><view class="sidebar-content">{{ sideValue === 'hot' ? '热门推荐内容' : '新品上架内容' }}</view></view
        ></DemoBlock
      >
      <DemoBlock title="右侧滚动区双向锚点联动" index="02"
        ><view class="sidebar-stage"
          ><m-side-bar v-model="linkedSideValue" @change="onLinkedSideChange"
            ><m-side-bar-item
              v-for="section in linkedSections"
              :key="section.value"
              :value="section.value"
              :label="section.label" /></m-side-bar
          ><scroll-view
            class="sidebar-linked-scroll"
            :scroll-y="true"
            :scroll-into-view="linkedAnchor"
            :scroll-with-animation="true"
            @scroll="onLinkedScroll"
            ><view
              v-for="section in linkedSections"
              :id="`linked-${section.value}`"
              :key="section.value"
              class="sidebar-linked-section"
              ><text>{{ section.label }}</text
              ><view v-for="n in 5" :key="n" class="linked-row">{{ section.label }}条目 {{ n }}</view></view
            ></scroll-view
          ></view
        ></DemoBlock
      >
    </template>
    <template v-else-if="id === 'index-list'">
      <DemoBlock title="字母分组与连续滑动定位" index="01"
        ><text class="demo-tip">点击或连续滑动右侧字母索引，观察实底吸顶标题与中央气泡。</text
        ><m-index-list :groups="indexGroups" height="760rpx" @select="onIndexSelect"
      /></DemoBlock>
    </template>
    <!-- Tabs -->
    <template v-else-if="id === 'tabs'">
      <DemoBlock title="线型滑动指示条" index="01"><m-tabs v-model="activeTab" :options="basicTabOptions" /></DemoBlock>
      <DemoBlock title="胶囊形态" index="02"
        ><m-tabs v-model="activeTab" :options="basicTabOptions" variant="pill" :bordered="false"
      /></DemoBlock>
      <DemoBlock title="徽标与禁用项" index="03"><m-tabs v-model="badgeTab" :options="badgeTabOptions" /></DemoBlock>
      <DemoBlock title="横向滚动自动居中" index="04"
        ><m-tabs v-model="scrollTab" :options="scrollTabOptions" :scrollable="true"
      /></DemoBlock>
    </template>

    <!-- Segmented -->
    <template v-else-if="id === 'segmented'">
      <DemoBlock title="白卡滑块" index="01"><m-segmented v-model="segVal" :options="segOptions" /></DemoBlock>
      <DemoBlock title="主色滑块（primary）" index="02"
        ><m-segmented v-model="segVal" :options="segOptions" variant="primary"
      /></DemoBlock>
      <DemoBlock title="分段尺寸" index="03"
        ><m-segmented v-model="segVal" :options="segOptions" size="small" /><m-segmented
          v-model="segVal"
          :options="segOptions"
          size="medium" /><m-segmented v-model="segVal" :options="segOptions" size="large"
      /></DemoBlock>
      <DemoBlock title="单项与整组禁用" index="04"
        ><m-segmented v-model="segDisVal" :options="segDisabledOptions" /><m-segmented
          v-model="segVal"
          :options="segOptions"
          :disabled="true"
      /></DemoBlock>
    </template>

    <m-toast v-model:show="stageToast.show" :title="stageToast.title" />
  </DemoPage>
</template>

<script setup lang="ts">
import type { MFabAction } from 'maple-uni';
import type { MBackTopTheme, MTransitionName } from 'maple-uni';
import DemoNavFrame from '../../components/DemoNavFrame.vue';
import type { MSegmentedOption, MSegmentedValue, MTabOption, MTabValue } from 'maple-uni';
import type { MDropdownOption, MIndexListGroup, MSideBarValue } from 'maple-uni';
import type { MTabbarItem, MTabbarValue } from 'maple-uni';
import { onLoad, onPageScroll } from '@dcloudio/uni-app';
import { getNavMetrics } from 'maple-uni';
import { computed, getCurrentInstance, nextTick, onBeforeUnmount, reactive, ref } from 'vue';
import DemoBlock from '../../components/DemoBlock.vue';
import DemoPage from '../../components/DemoPage.vue';
import { findComponentMeta } from '../../registry';

const id = ref('navbar');
const meta = computed(() => findComponentMeta('navigation', id.value)!);

onLoad((query) => {
  if (query?.id) id.value = String(query.id);
});
const stepCurrent = ref(1);
const stageScrollTop = ref(0);
const scrollTopTarget = ref(0);

function onStageScroll(event: unknown) {
  const top = (event as { detail?: { scrollTop?: number } })?.detail?.scrollTop ?? 0;
  stageScrollTop.value = top;
}

function scrollToStageTop() {
  scrollTopTarget.value = stageScrollTop.value;
  setTimeout(() => {
    scrollTopTarget.value = 0;
  }, 16);
}
const barVal = ref<MTabbarValue>('home');
const barItems: MTabbarItem[] = [
  { value: 'home', label: '首页', icon: 'house' },
  { value: 'explore', label: '发现', icon: 'compass', dot: true },
  { value: 'mine', label: '我的', icon: 'user', badge: 3 },
];

const productFilter = ref<string | number>('all');
const sortFilter = ref<string | number>('default');
const productOptions: MDropdownOption[] = [
  { label: '全部商品', value: 'all' },
  { label: '新品', value: 'new' },
  { label: '暂不可选', value: 'off', disabled: true },
];
const sortOptions: MDropdownOption[] = [
  { label: '默认排序', value: 'default' },
  { label: '价格优先', value: 'price' },
];
const customDropdownRef = ref<{ close: () => void } | null>(null);
const sideValue = ref<MSideBarValue>('hot');
const indexGroups: MIndexListGroup[] = [
  {
    index: 'A',
    items: [
      { label: '阿坝', desc: '四川' },
      { label: '安庆', desc: '安徽' },
      { label: '鞍山', desc: '辽宁' },
    ],
  },
  { index: 'B', items: [{ label: '北京' }, { label: '保定' }, { label: '包头' }] },
  { index: 'C', items: [{ label: '成都' }, { label: '长沙' }, { label: '重庆' }] },
  { index: 'H', items: [{ label: '杭州' }, { label: '合肥' }, { label: '海口' }] },
  { index: 'S', items: [{ label: '上海' }, { label: '深圳' }, { label: '苏州' }] },
];
const stageToast = reactive({ show: false, title: '' });
function showStageToast(title: string) {
  stageToast.title = title;
  stageToast.show = true;
}
function onIndexSelect(payload: { index: string; item: MIndexListGroup['items'][number] }) {
  showStageToast(`已选择：${payload.item.label}`);
}
const barSlotVal = ref<MTabbarValue>('home');

const activeTab = ref<MTabValue>('all');
const badgeTab = ref<MTabValue>('all');
const scrollTab = ref<MTabValue>('t1');

const basicTabOptions: MTabOption[] = [
  { label: '全部', value: 'all' },
  { label: '推荐', value: 'hot' },
  { label: '最新', value: 'new' },
];

const badgeTabOptions: MTabOption[] = [
  { label: '全部', value: 'all' },
  { label: '推荐', value: 'hot', dot: true },
  { label: '消息', value: 'msg', badge: 6 },
  { label: '禁用', value: 'off', disabled: true },
];

const scrollTabOptions: MTabOption[] = Array.from({ length: 8 }, (_, i) => ({
  label: `分类 ${i + 1}`,
  value: `t${i + 1}`,
}));

const segVal = ref<MSegmentedValue>('day');
const segDisVal = ref<MSegmentedValue>('day');

const segOptions: MSegmentedOption[] = [
  { label: '日视图', value: 'day' },
  { label: '周视图', value: 'week' },
  { label: '月视图', value: 'month' },
];

const segDisabledOptions: MSegmentedOption[] = [
  { label: '日视图', value: 'day' },
  { label: '周视图', value: 'week', disabled: true },
  { label: '月视图', value: 'month' },
];
const btShape = ref<'circle' | 'pill'>('circle');
const btShapeOptions: MSegmentedOption[] = [
  { label: '圆形', value: 'circle' },
  { label: '胶囊', value: 'pill' },
];
const btTheme = ref<MBackTopTheme>('primary');
const btAnim = ref<MTransitionName>('zoom');
const btThemeOptions: MSegmentedOption[] = [
  { label: '浅色', value: 'light' },
  { label: '主色', value: 'primary' },
  { label: '深色', value: 'dark' },
];
const btAnimOptions: MSegmentedOption[] = [
  { label: 'fade', value: 'fade' },
  { label: 'zoom', value: 'zoom' },
  { label: 'fade-up', value: 'fade-up' },
  { label: 'slide-right', value: 'slide-right' },
];
function onTabReclick(payload: { value: MTabbarValue; item?: MTabbarItem }) {
  showStageToast(`重复点击：${payload.item?.label || payload.value}`);
}
const clickableStep = ref(1);
const dynamicStep = ref(false);
const navHeight = getNavMetrics().totalHeight;
const stickyFixed = ref(false);
function onStickyChange(payload: { isFixed: boolean }) {
  stickyFixed.value = payload.isFixed;
}
const pageScrollTop = ref(0);
onPageScroll((event) => {
  pageScrollTop.value = event.scrollTop;
});
const fabMode = ref<MSegmentedValue>('icon');
const fabModeOptions: MSegmentedOption[] = [
  { label: '基础图标', value: 'icon' },
  { label: '胶囊文案', value: 'pill' },
  { label: '展开子菜单', value: 'menu' },
];
const fabActions: MFabAction[] = [
  { label: '新建', icon: 'plus' },
  { label: '收藏', icon: 'heart' },
  { label: '分享', icon: 'share-2' },
];
function onFabClick() {
  if (fabMode.value !== 'menu') showStageToast('点击悬浮按钮');
}
function onFabSelect(payload: { action: MFabAction; index: number }) {
  showStageToast(`已选择：${payload.action.label}`);
}
const filterInStock = ref(false);
function confirmCustomFilter() {
  customDropdownRef.value?.close();
  showStageToast(filterInStock.value ? '仅显示有货商品' : '显示全部商品');
}
const linkedSections = [
  { value: 'hot', label: '热门' },
  { value: 'new', label: '新品' },
  { value: 'sale', label: '优惠' },
];
const linkedSideValue = ref<MSideBarValue>('hot');
const linkedAnchor = ref('');
const demoInstance = getCurrentInstance();
let linkedMeasureSeq = 0;
function onLinkedSideChange(value: MSideBarValue) {
  linkedAnchor.value = '';
  nextTick(() => {
    linkedAnchor.value = `linked-${value}`;
  });
}
function onLinkedScroll() {
  if (!demoInstance?.proxy) return;
  const seq = ++linkedMeasureSeq;
  const query = uni.createSelectorQuery().in(demoInstance.proxy);
  query.select('.sidebar-linked-scroll').boundingClientRect();
  query.selectAll('.sidebar-linked-section').boundingClientRect();
  query.exec((result) => {
    if (seq !== linkedMeasureSeq || !Array.isArray(result)) return;
    const viewport = result[0] as { top: number } | null;
    const sections = result[1] as Array<{ top: number }> | null;
    if (!viewport || !sections?.length) return;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.top <= viewport.top + 8) active = index;
    });
    linkedSideValue.value = linkedSections[active]?.value || 'hot';
  });
}
onBeforeUnmount(() => {
  linkedMeasureSeq += 1;
});
</script>

<style lang="scss" scoped>
.demo-tip {
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
}

.backtop-stage {
  position: relative;
  height: 560rpx;
}

.backtop-scroll {
  height: 100%;
}

.backtop-row {
  padding: 26rpx 32rpx;
  font-size: 26rpx;
  border-bottom: 1rpx solid var(--m-border-level-1-color);
}

.sticky-bar {
  padding: 24rpx 28rpx;
  background-color: var(--m-primary-color);
  color: #fff;
  font-size: 28rpx;
  font-weight: 700;
}

.sticky-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.sticky-card {
  padding: 44rpx 28rpx;
  border: 2rpx solid var(--m-border-level-1-color);
  border-radius: 20rpx;
  background-color: var(--m-bg-color-container);
  font-size: 28rpx;
}

.demo-sub-tip {
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
}

.nav-save-btn {
  font-size: 28rpx;
  color: var(--m-primary-color);
}

.custom-panel {
  padding: 32rpx;
}

.sidebar-stage {
  display: flex;
  height: 440rpx;
}

.sidebar-content {
  flex: 1;
  padding: 28rpx;
  font-size: 28rpx;
}

.nav-mock-search {
  width: 100%;
  height: 60rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  border-radius: var(--m-radius-round);
  background-color: var(--m-bg-color-secondarycontainer);
  color: var(--m-text-color-placeholder);
  font-size: 24rpx;
}

.demo-actions {
  display: flex;
  gap: 20rpx;
}

.dropdown-up-stage {
  padding-top: 240rpx;
}

.sidebar-linked-scroll {
  flex: 1;
  min-width: 0;
  height: 100%;
}

.sidebar-linked-section {
  padding: 24rpx;
  font-size: 28rpx;
  font-weight: 700;
}

.linked-row {
  padding: 24rpx 0;
  font-size: 26rpx;
  font-weight: 400;
  border-bottom: 1rpx solid var(--m-border-level-1-color);
}

.dropdown-full-bleed {
  margin: 0 -32rpx;
  border-top: 1rpx solid var(--m-border-level-1-color);
}
</style>
