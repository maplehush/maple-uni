<template>
  <m-popup :show="show" placement="center" :close-on-overlay-click="false" :round="true">
    <view class="m-privacy">
      <view class="m-privacy__icon">
        <m-icon name="shield-check" size="52rpx" color="var(--m-primary-color)" />
      </view>

      <text class="m-privacy__title">{{ title }}</text>

      <view class="m-privacy__desc">
        <text>{{ prefixText }}</text>
        <text class="m-privacy__link" @click="onOpenContract">{{ contractName }}</text>
        <text>{{ suffixText }}</text>
      </view>

      <view class="m-privacy__footer">
        <m-button color="default" variant="light" :block="true" custom-class="m-privacy__btn" @click="onDisagree">
          {{ disagreeText }}
        </m-button>
        <button
          class="m-privacy__agree-btn"
          open-type="agreePrivacyAuthorization"
          @agreeprivacyauthorization="onAgree"
          @click="onAgreeFallback"
        >
          {{ agreeText }}
        </button>
      </view>
    </view>
  </m-popup>
</template>

<script lang="ts">
declare const wx: { openPrivacyContract?: (options: Record<string, never>) => void };

export default {
  name: 'MPrivacyPopup',
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: 'shared',
  },
};
</script>

<script setup lang="ts">
import MButton from '../m-button/m-button.vue';
import MIcon from '../m-icon/m-icon.vue';
import MPopup from '../m-popup/m-popup.vue';

export interface MPrivacyPopupProps {
  show?: boolean;
  title?: string;
  contractName?: string;
  prefixText?: string;
  suffixText?: string;
  agreeText?: string;
  disagreeText?: string;
}

withDefaults(defineProps<MPrivacyPopupProps>(), {
  show: false,
  title: '隐私保护指引',
  contractName: '《用户隐私保护指引》',
  prefixText: '在使用当前服务前，请仔细阅读',
  suffixText: '。如你同意，请点击“同意并继续”。',
  agreeText: '同意并继续',
  disagreeText: '暂不同意',
});

const emit = defineEmits<{
  'update:show': [visible: boolean];
  agree: [];
  disagree: [];
  'open-contract': [];
}>();

function onOpenContract() {
  emit('open-contract');
  // #ifdef MP-WEIXIN
  if (typeof wx !== 'undefined' && typeof wx.openPrivacyContract === 'function') {
    wx.openPrivacyContract({});
  }
  // #endif
}

function onAgree() {
  emit('update:show', false);
  emit('agree');
}

function onAgreeFallback() {
  // #ifndef MP-WEIXIN
  onAgree();
  // #endif
}

function onDisagree() {
  emit('update:show', false);
  emit('disagree');
}
</script>

<style lang="scss">
.m-privacy {
  padding: 40rpx 36rpx 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  &__icon {
    width: 96rpx;
    height: 96rpx;
    border-radius: 50%;
    background-color: var(--m-primary-color-light);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__title {
    margin-top: 24rpx;
    font-size: 34rpx;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }

  &__desc {
    margin-top: 16rpx;
    font-size: 26rpx;
    line-height: 1.65;
    color: var(--m-text-color-secondary);
  }

  &__link {
    color: var(--m-primary-color);
    font-weight: 600;
  }

  &__footer {
    margin-top: 36rpx;
    width: 100%;
    display: flex;
    gap: 20rpx;
  }

  &__btn {
    flex: 1;
  }

  &__agree-btn {
    flex: 1;
    height: 80rpx;
    margin: 0;
    padding: 0;
    border-radius: var(--m-radius-round);
    background-color: var(--m-primary-color);
    color: #fff;
    font-size: 28rpx;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;

    &::after {
      display: none;
    }
  }
}
</style>
