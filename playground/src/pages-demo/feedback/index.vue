<template>
  <DemoPage
    :title="meta.name"
    :subtitle="meta.title"
    :header-title="`${meta.name} ${meta.title}`"
    :header-tag="meta.tag"
    :header-desc="meta.desc"
    :white-canvas="true"
  >
    <!-- Popup -->
    <template v-if="id === 'popup'">
      <DemoBlock title="基础五向弹出" index="01"
        ><view class="popup-directions"
          ><m-button
            v-for="placement in popupPlacements"
            :key="placement"
            size="small"
            color="primary"
            variant="light"
            @click="openPopup(placement)"
            >{{ placement }}</m-button
          ></view
        ></DemoBlock
      >
      <DemoBlock title="居中透明活动卡" index="02"
        ><m-button color="primary" @click="promoShow = true">领取秋枫好礼</m-button></DemoBlock
      >
      <m-popup
        v-model:show="popupShow"
        :placement="popupPlacement"
        :show-handle="popupPlacement === 'bottom'"
        :closable="true"
        ><view class="popup-box"
          ><text class="popup-box__title">Popup（{{ popupPlacement }}）</text
          ><m-button color="primary" :block="true" @click="popupShow = false">关闭</m-button></view
        ></m-popup
      >
      <m-popup
        v-model:show="promoShow"
        placement="center"
        :transparent="true"
        :closable="true"
        close-btn-position="bottom-center"
        ><view class="promo-card"
          ><m-icon name="gift" size="112rpx" color="#fff" /><text class="promo-card__title">秋枫好礼</text
          ><text class="promo-card__desc">秋日限定好礼，与你温暖相遇</text
          ><m-button color="default" block @click="promoShow = false">立即领取</m-button></view
        ></m-popup
      >
    </template>

    <!-- Toast -->
    <template v-else-if="id === 'toast'">
      <DemoBlock title="头部轻通知" index="01"
        ><m-cell-group :inset="true"
          ><m-cell title="信息提示" :is-link="true" @click="openToast('info', '你有一条新消息')" /><m-cell
            title="成功提示"
            :is-link="true"
            @click="openToast('success', '保存成功')" /><m-cell
            title="警告提示"
            :is-link="true"
            @click="openToast('warning', '请检查填写内容')" /><m-cell
            title="错误提示"
            :is-link="true"
            @click="openToast('error', '操作失败，请重试')" /></m-cell-group
      ></DemoBlock>
      <DemoBlock title="居中强聚焦" index="02"
        ><m-cell-group :inset="true"
          ><m-cell
            title="纯文字胶囊"
            :is-link="true"
            @click="openToast('none', '这是一条轻提示', '', 'center')" /><m-cell
            title="成功方卡"
            :is-link="true"
            @click="openToast('success', '操作成功', '', 'center')" /><m-cell
            title="加载中（1.5 秒防穿透）"
            :is-link="true"
            @click="
              openToast('loading', '加载中...', '', 'center', { forbidClick: true, duration: 1500 })
            " /></m-cell-group
      ></DemoBlock>
      <DemoBlock title="自定义表面质感与单次样式" index="03"
        ><m-cell-group :inset="true"
          ><m-cell
            title="顶部酷黑质感"
            :is-link="true"
            @click="openToast('info', '酷黑轻通知', '', 'top', { surface: 'dark' })" /><m-cell
            title="居中纯净白卡"
            :is-link="true"
            @click="openToast('success', '保存成功', '', 'center', { surface: 'light' })" /><m-cell
            title="自定义主题色背景"
            :is-link="true"
            @click="
              openToast('none', '品牌色轻提示', '', 'top', { customStyle: 'background: #1677ff; color: #fff;' })
            " /></m-cell-group
      ></DemoBlock>
    </template>

    <!-- Dialog -->
    <template v-else-if="id === 'dialog'">
      <DemoBlock title="触发示例" index="01"
        ><m-cell-group :inset="true"
          ><m-cell title="常规确认框" :is-link="true" @click="openDialog(false)" /><m-cell
            title="危险操作确认框（警示红）"
            :is-link="true"
            @click="openDialog(true)" /></m-cell-group
      ></DemoBlock>
      <m-dialog
        v-model:show="dialogShow"
        :title="dialogDanger ? '确认删除' : '确认操作'"
        :content="dialogDanger ? '删除后该记录将无法恢复，请谨慎操作。' : '是否确认继续当前操作？'"
        :confirm-text="dialogDanger ? '确认删除' : '确认'"
        :confirm-theme="dialogDanger ? 'danger' : 'primary'"
        @confirm="openToast('success', '已确认操作')"
      />
    </template>

    <!-- ActionSheet -->
    <template v-else-if="id === 'action-sheet'">
      <m-cell-group title="动作面板" :inset="true">
        <m-cell title="唤起底部动作面板" :is-link="true" @click="sheetShow = true" />
      </m-cell-group>
      <m-action-sheet
        v-model:show="sheetShow"
        description="请选择操作"
        :actions="sheetActions"
        @select="onSheetSelect"
      />
    </template>

    <!-- NoticeBar -->
    <template v-else-if="id === 'notice-bar'">
      <DemoBlock title="语义主题" index="01">
        <m-notice-bar theme="warning" content="警示通告：系统将于今晚 23:00 例行维护。" />
        <m-notice-bar theme="primary" content="主色通告：Maple Uni 已完成 68 套组件全量落地。" />
        <m-notice-bar theme="success" content="成功通告：所有门禁检查均已通过。" />
        <m-notice-bar theme="danger" content="危险通告：当前网络环境不稳定，请检查连接。" />
      </DemoBlock>

      <DemoBlock title="可关闭通告" index="02">
        <m-notice-bar theme="warning" content="点击右侧关闭图标可隐藏本条通告。" :closable="true" />
      </DemoBlock>

      <DemoBlock title="右侧跳转箭头" index="03">
        <m-notice-bar theme="primary" content="查看最新版本更新日志" :is-link="true" />
      </DemoBlock>

      <DemoBlock title="多行换行展示" index="04">
        <m-notice-bar
          theme="primary"
          :wrapable="true"
          content="开启 wrapable 后，较长的通知文案会自动折行展示，避免关键提示信息被单行截断。"
        />
      </DemoBlock>
    </template>

    <template v-else-if="id === 'overlay'">
      <DemoBlock index="01" title="独立遮罩"
        ><m-button
          color="primary"
          @click="
            overlayBlur = false;
            overlayShow = true;
          "
          >打开遮罩</m-button
        ></DemoBlock
      >
      <DemoBlock index="02" title="模糊遮罩"
        ><m-button
          color="primary"
          @click="
            overlayBlur = true;
            overlayShow = true;
          "
          >打开模糊遮罩</m-button
        ></DemoBlock
      >
      <m-overlay v-model:show="overlayShow" :blur="overlayBlur" @click="overlayShow = false">
        <view class="overlay-card" @click.stop
          ><m-button color="primary" @click="overlayShow = false">关闭遮罩</m-button></view
        >
      </m-overlay>
    </template>
    <template v-else-if="id === 'notify'">
      <DemoBlock index="01" title="语义主题"
        ><m-button
          v-for="t in notifyThemes"
          :key="t"
          color="primary"
          variant="light"
          @click="
            notifyTheme = t;
            notifyShow = true;
          "
          >{{ t }}</m-button
        ></DemoBlock
      >
      <m-notify v-model:show="notifyShow" :theme="notifyTheme" message="Maple Uni 消息通知" />
    </template>
    <template v-else-if="id === 'result'">
      <DemoBlock
        v-for="(t, sectionIndex) in resultThemes"
        :key="t"
        :index="String(sectionIndex + 1).padStart(2, '0')"
        :title="t"
        ><m-result :theme="t" title="操作结果" description="请查看当前操作的处理结果"
          ><m-button color="primary" size="small" @click="openToast('info', '已点击操作')">知道了</m-button></m-result
        ></DemoBlock
      >
    </template>
    <template v-else-if="id === 'swipe-cell'">
      <DemoBlock index="01" title="左滑操作"
        ><m-swipe-cell :right-width="80"
          ><m-cell title="向左滑动" /><template #right
            ><view class="swipe-action" @click="openToast('success', '已点击删除')">删除</view></template
          ></m-swipe-cell
        ></DemoBlock
      >
      <DemoBlock index="02" title="左右操作"
        ><m-swipe-cell :left-width="80" :right-width="80"
          ><m-cell title="向左或向右滑动" /><template #left
            ><view class="swipe-action swipe-action--primary" @click="openToast('info', '已收藏')">收藏</view></template
          ><template #right
            ><view class="swipe-action" @click="openToast('info', '已删除')">删除</view></template
          ></m-swipe-cell
        ></DemoBlock
      >
    </template>
    <template v-else-if="id === 'popover'">
      <DemoBlock index="01" title="12 方位与深浅主题">
        <m-cell title="气泡方位" :value="popoverPlacement" :is-link="true" @click="popoverPickerShow = true" />
        <view class="popover-stage">
          <m-popover
            v-model:show="darkPopoverShow"
            :placement="popoverPlacement"
            theme="dark"
            content="Maple Uni 深色提示"
          >
            <m-button color="primary" size="small">深色气泡</m-button>
          </m-popover>
          <m-popover
            v-model:show="lightPopoverShow"
            :placement="popoverPlacement"
            theme="light"
            content="Maple Uni 浅色提示"
          >
            <m-button color="primary" variant="light" size="small">浅色气泡</m-button>
          </m-popover>
        </view>
      </DemoBlock>
      <DemoBlock index="02" title="带图标的操作菜单">
        <m-popover
          v-model:show="actionPopoverShow"
          placement="top-start"
          theme="light"
          :actions="popoverActions"
          @select="onPopoverSelect"
        >
          <m-button color="primary">打开菜单</m-button>
        </m-popover>
      </DemoBlock>
      <m-picker
        v-model:show="popoverPickerShow"
        v-model="popoverPickerValue"
        title="选择气泡方位"
        :columns="popoverPlacementOptions"
        @confirm="onPopoverPlacementConfirm"
      />
    </template>
    <template v-else-if="id === 'share-sheet'">
      <DemoBlock index="01" title="单行分享渠道"
        ><m-button
          color="primary"
          @click="
            shareRows = false;
            shareShow = true;
          "
          >打开分享面板</m-button
        ></DemoBlock
      >
      <DemoBlock index="02" title="多行分享渠道"
        ><m-button
          color="primary"
          @click="
            shareRows = true;
            shareShow = true;
          "
          >打开多行面板</m-button
        ></DemoBlock
      >
      <m-share-sheet
        v-model:show="shareShow"
        :options="shareRows ? shareOptionsRows : shareOptions"
        @select="onShareSelect"
      />
    </template>
    <template v-else-if="id === 'floating-panel'">
      <DemoBlock index="01" title="多档阻尼吸附">
        <view class="demo-controls">
          <m-button
            v-for="height in [120, 360, 580]"
            :key="height"
            size="small"
            color="primary"
            :variant="fpHeight === height ? 'solid' : 'light'"
            @click="fpHeight = height"
            >{{ height }}px</m-button
          >
        </view>
        <text>当前高度：{{ fpHeight }}px，拖动底部把手可吸附至最近档位。</text>
        <view class="demo-controls"><m-switch v-model="fpContentDrag" /><text>允许内容区拖动面板</text></view>
      </DemoBlock>
      <m-floating-panel v-model:height="fpHeight" :anchors="[120, 360, 580]" :content-draggable="fpContentDrag">
        <view v-for="n in 24" :key="n" class="panel-demo-row">面板内容 {{ n }}</view>
      </m-floating-panel>
    </template>
    <template v-else-if="id === 'page-sheet'">
      <DemoBlock index="01" title="半屏页"
        ><m-button color="primary" @click="pageSheetShow = true">打开半屏页</m-button></DemoBlock
      >
      <m-page-sheet v-model:show="pageSheetShow" title="半屏页面"
        ><view class="sheet-demo-body"
          ><text>微信端使用 page-container，可通过遮罩或关闭按钮退出。</text
          ><m-button color="primary" @click="pageSheetShow = false">关闭</m-button></view
        ></m-page-sheet
      >
    </template>
    <template v-else-if="id === 'privacy-popup'">
      <DemoBlock index="01" title="隐私保护指引"
        ><m-button color="primary" @click="privacyShow = true">打开隐私弹窗</m-button></DemoBlock
      >
      <m-privacy-popup
        v-model:show="privacyShow"
        @agree="openToast('success', '已同意隐私指引')"
        @disagree="openToast('info', '暂不同意')"
        @open-contract="openToast('info', '查看隐私指引')"
      />
    </template>

    <m-toast v-bind="toast" v-model:show="toast.show" />
  </DemoPage>
</template>

<script setup lang="ts">
import type { MToastProps } from 'maple-uni';
import type { MPopoverAction, MPopoverPlacement, MShareSheetOption } from 'maple-uni';
import { onShareAppMessage } from '@dcloudio/uni-app';
import type { MNotifyTheme, MResultTheme } from 'maple-uni';
import DemoBlock from '../../components/DemoBlock.vue';
import { onLoad } from '@dcloudio/uni-app';
import type { MActionSheetItem, MPopupPlacement, MToastPosition, MToastTheme } from 'maple-uni';
import { computed, reactive, ref } from 'vue';
import DemoPage from '../../components/DemoPage.vue';
import { findComponentMeta } from '../../registry';

const id = ref('popup');
const meta = computed(() => findComponentMeta('feedback', id.value)!);

const popupShow = ref(false);
const popupPlacement = ref<MPopupPlacement>('bottom');
const dialogShow = ref(false);
const sheetShow = ref(false);

const sheetActions: MActionSheetItem[] = [
  { label: '保存到相册', subname: '高清原图' },
  { label: '分享给好友' },
  { label: '删除记录', danger: true },
];

const toast = reactive<MToastProps>({
  show: false,
  theme: 'info',
  title: '',
  description: '',
  position: 'top',
  surface: 'auto',
  direction: undefined,
  forbidClick: false,
  duration: 2000,
  customStyle: '',
});

onLoad((query) => {
  if (query?.id) id.value = String(query.id);
});

function onSheetSelect(payload: { item: MActionSheetItem; index: number }) {
  openToast('info', `已选择：${payload.item.label}`);
}

function openPopup(placement: MPopupPlacement) {
  popupPlacement.value = placement;
  popupShow.value = true;
}

function openToast(
  t: MToastTheme,
  title: string,
  description = '',
  position: MToastPosition = 'top',
  options: Partial<MToastProps> = {}
) {
  Object.assign(toast, {
    theme: t,
    title,
    description,
    position,
    surface: 'auto',
    direction: undefined,
    forbidClick: false,
    duration: 2000,
    customStyle: '',
    customClass: '',
    ...options,
    show: true,
  });
}
const popupPlacements: MPopupPlacement[] = ['top', 'left', 'center', 'bottom', 'right'];
const promoShow = ref(false);
const dialogDanger = ref(false);
function openDialog(danger: boolean) {
  dialogDanger.value = danger;
  dialogShow.value = true;
}

const overlayShow = ref(false);
const overlayBlur = ref(false);
const notifyShow = ref(false);
const notifyTheme = ref<MNotifyTheme>('primary');
const notifyThemes: MNotifyTheme[] = ['primary', 'success', 'warning', 'danger'];
const resultThemes: MResultTheme[] = ['default', 'success', 'warning', 'error'];
const popoverPlacements: MPopoverPlacement[] = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'left',
  'left-start',
  'left-end',
  'right',
  'right-start',
  'right-end',
];
const popoverPlacement = ref<MPopoverPlacement>('bottom');
const darkPopoverShow = ref(false);
const lightPopoverShow = ref(false);
const popoverPickerShow = ref(false);
const popoverPickerValue = ref<Array<string | number>>(['bottom']);
const popoverPlacementOptions = popoverPlacements.map((placement) => ({ label: placement, value: placement }));
function onPopoverPlacementConfirm(payload: { values: Array<string | number> }) {
  const placement = popoverPlacements.find((item) => item === payload.values[0]);
  if (!placement) return;
  darkPopoverShow.value = false;
  lightPopoverShow.value = false;
  popoverPlacement.value = placement;
}
const actionPopoverShow = ref(false);
const popoverActions: MPopoverAction[] = [
  { label: '收藏', icon: 'heart' },
  { label: '分享', icon: 'share-2' },
  { label: '禁用操作', icon: 'lock', disabled: true },
];
const shareShow = ref(false);
const shareRows = ref(false);
const shareOptions: MShareSheetOption[] = [
  { name: '微信好友', icon: 'share-2', openType: 'share', color: '#16a34a' },
  { name: '复制链接', icon: 'link' },
  { name: '保存图片', icon: 'download' },
  { name: '收藏', icon: 'heart' },
];
const shareOptionsRows: MShareSheetOption[][] = [
  shareOptions,
  [
    { name: '更多操作', icon: 'plus' },
    { name: '复制', icon: 'copy' },
  ],
];
const fpHeight = ref(120);
const fpContentDrag = ref(true);
const pageSheetShow = ref(false);
const privacyShow = ref(false);
function onPopoverSelect(payload: { action: MPopoverAction; index: number }) {
  openToast('info', `已选择：${payload.action.label}`);
}
function onShareSelect(payload: { option: MShareSheetOption; index: number }) {
  if (payload.option.openType !== 'share') openToast('info', `已选择：${payload.option.name}`);
}
onShareAppMessage(() => ({ title: 'Maple Uni 组件展台', path: '/pages/index/index' }));
</script>

<style lang="scss" scoped>
.popup-box {
  padding: 36rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;

  &__title {
    font-size: 30rpx;
    font-weight: 700;
  }
}

.overlay-card {
  padding: 40rpx;
  border-radius: var(--m-radius-large);
  background-color: var(--m-bg-color-container);
}

.swipe-action {
  width: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--m-danger-color);
  color: #fff;

  &--primary {
    background-color: var(--m-primary-color);
  }
}

.popover-stage {
  padding: 160rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 72rpx;
  justify-content: center;
}

.panel-demo-row {
  padding: 24rpx 32rpx;
  font-size: 26rpx;
  border-bottom: 1rpx solid var(--m-border-level-1-color);
}

.sheet-demo-body {
  min-height: 360rpx;
  display: flex;
  flex-direction: column;
  gap: 28rpx;
  font-size: 28rpx;
}

.popup-directions {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.promo-card {
  padding: 56rpx 40rpx 40rpx;
  border-radius: 32rpx;
  background: linear-gradient(145deg, #ff9a44, #fa541c 60%, #d4380d);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28rpx;
  text-align: center;
}

.promo-card__title {
  font-size: 48rpx;
  font-weight: 800;
}

.promo-card__desc {
  font-size: 26rpx;
  line-height: 1.5;
}

.demo-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20rpx;
}
</style>
