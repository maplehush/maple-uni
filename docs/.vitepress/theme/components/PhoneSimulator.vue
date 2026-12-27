<template>
  <div class="phone-sim">
    <!-- 顶部路由与操作条 -->
    <div class="phone-sim__toolbar">
      <div class="phone-sim__route" :title="displayRoute">
        <span class="phone-sim__dot" />
        <span class="phone-sim__path">{{ displayRoute }}</span>
      </div>

      <div class="phone-sim__actions">
        <button
          type="button"
          class="phone-sim__icon-btn"
          title="重置当前演示"
          aria-label="重置当前演示"
          @click="onReset"
        >
          <RotateCcw :size="15" />
        </button>

        <div class="phone-sim__qr-wrap">
          <button
            type="button"
            class="phone-sim__icon-btn"
            title="真机预览说明"
            aria-label="真机预览说明"
            @click.stop="qrOpen = !qrOpen"
            :aria-expanded="qrOpen"
          >
            <QrCode :size="15" />
          </button>

          <div v-if="qrOpen" class="phone-sim__qr-popover" @click.stop>
            <img v-if="qrCodeUrl" :src="qrCodeUrl" alt="小程序体验码" class="phone-sim__qr-img" />
            <div v-else class="phone-sim__qr-empty">
              <p class="phone-sim__qr-title">真机体验</p>
              <p class="phone-sim__qr-desc">
                可在仓库运行 <code>pnpm dev:wx</code> 或 <code>pnpm dev:alipay</code> 在开发者工具中预览真机效果。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- iPhone 灵动岛手机外壳 -->
    <div class="phone-sim__frame">
      <div
        :class="['phone-sim__device', theme.state.dark ? 'm-theme-dark' : 'm-theme-light']"
        :style="theme.themeVars.value"
      >
        <!-- 系统状态栏 + 灵动岛 -->
        <div class="phone-sim__status">
          <span class="phone-sim__time">18:48</span>
          <div class="phone-sim__island" />
          <span class="phone-sim__signal">5G</span>
        </div>

        <!-- 小程序仿真导航栏 -->
        <div class="phone-sim__navbar">
          <button
            type="button"
            class="phone-sim__nav-back"
            title="回到顶部并重置"
            aria-label="回到顶部并重置"
            @click="onReset"
          >
            <ChevronLeft :size="18" />
          </button>

          <span class="phone-sim__nav-title">{{ pageTitle }}</span>

          <!-- 仿真小程序胶囊（••• | ⊙） -->
          <div class="phone-sim__capsule" aria-hidden="true">
            <span class="phone-sim__capsule-dots">
              <i />
              <i />
              <i />
            </span>
            <span class="phone-sim__capsule-divider" />
            <span class="phone-sim__capsule-circle">
              <i />
            </span>
          </div>
        </div>

        <!-- 隔离定位与裁切屏幕区：所有 fixed 弹层 / Toast / 回顶均锁在此视口内 -->
        <div class="phone-sim__screen">
          <div ref="scrollRef" class="phone-sim__scroll">
            <component :is="demoComponent" v-if="demoComponent" :key="`${componentSlug}-${bridge.state.resetToken}`" />
            <div v-else class="phone-sim__fallback">
              <p class="phone-sim__fallback-title">{{ pageTitle }}</p>
              <p class="phone-sim__fallback-desc">交互演示建设中，可参考左侧文档与 API 说明。</p>
            </div>
          </div>

          <!-- 底部 Home Indicator -->
          <div class="phone-sim__home-indicator" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronLeft, QrCode, RotateCcw } from 'lucide-vue-next';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useDemoBridge } from '../composables/useDemoBridge';
import { useThemeState } from '../composables/useThemeState';
import { DEMO_REGISTRY } from '../demos/registry';

const props = withDefaults(
  defineProps<{
    componentSlug: string;
    pageTitle: string;
    categoryKey?: string;
    qrCodeUrl?: string;
  }>(),
  {
    categoryKey: 'basic',
    qrCodeUrl: '',
  }
);

const theme = useThemeState();
const bridge = useDemoBridge();
const scrollRef = ref<HTMLElement | null>(null);
const qrOpen = ref(false);

const demoComponent = computed(() => DEMO_REGISTRY[props.componentSlug] ?? null);

const displayRoute = computed(() => `/pages-demo/${props.categoryKey}/index?id=${props.componentSlug}`);

function onReset() {
  bridge.resetDemo();
  if (scrollRef.value) {
    scrollRef.value.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function handleOutsideClick() {
  if (qrOpen.value) qrOpen.value = false;
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('click', handleOutsideClick);
  }
});

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('click', handleOutsideClick);
  }
});

watch(
  () => props.componentSlug,
  () => {
    qrOpen.value = false;
    if (scrollRef.value) scrollRef.value.scrollTop = 0;
  }
);
</script>

<style lang="scss" scoped>
.phone-sim {
  width: 100%;
  max-width: 392px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  /* 顶部路由白卡 */
  &__toolbar {
    width: 100%;
    height: 40px;
    padding: 0 10px 0 14px;
    border-radius: 10px;
    background-color: var(--doc-bg-surface);
    border: 1px solid var(--doc-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  &__route {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--m-primary-color);
    flex-shrink: 0;
  }

  &__path {
    font-size: 12.5px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    color: var(--doc-text-secondary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__actions {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    flex-shrink: 0;
  }

  &__icon-btn {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: none;
    background: transparent;
    color: var(--doc-text-secondary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      color 0.15s ease;

    &:hover {
      background-color: var(--doc-bg-subtle);
      color: var(--doc-text-primary);
    }
  }

  &__qr-wrap {
    position: relative;
  }

  &__qr-popover {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    z-index: 30;
    width: 210px;
    padding: 14px;
    border-radius: 12px;
    background-color: var(--doc-bg-surface);
    border: 1px solid var(--doc-border);
    box-shadow: 0 12px 32px rgb(0 0 0 / 12%);
    text-align: center;
  }

  &__qr-img {
    width: 164px;
    height: 164px;
    display: block;
    margin: 0 auto;
    border-radius: 8px;
  }

  &__qr-title {
    margin: 0 0 6px;
    font-size: 13px;
    font-weight: 700;
    color: var(--doc-text-primary);
  }

  &__qr-desc {
    margin: 0;
    font-size: 12px;
    line-height: 1.55;
    color: var(--doc-text-secondary);
  }

  /* 手机黑框外壳 */
  &__frame {
    width: 100%;
    height: min(772px, calc(100dvh - 185px));
    min-height: 420px;
    padding: 11px;
    border-radius: 50px;
    background-color: #16181d;
    box-shadow:
      0 22px 48px -12px rgb(15 23 42 / 22%),
      0 0 0 1px rgb(255 255 255 / 8%) inset;
    box-sizing: border-box;
  }

  &__device {
    width: 100%;
    height: 100%;
    border-radius: 39px;
    overflow: hidden;
    background-color: var(--m-bg-color-page);
    display: flex;
    flex-direction: column;
  }

  /* 状态栏 + 灵动岛 */
  &__status {
    height: 44px;
    padding: 8px 24px 0;
    background-color: var(--m-bg-color-container);
    color: var(--m-text-color-primary);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }

  &__time,
  &__signal {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.01em;
  }

  &__island {
    width: 96px;
    height: 24px;
    border-radius: 999px;
    background-color: #111317;
  }

  /* 小程序仿真导航栏 */
  &__navbar {
    position: relative;
    height: 44px;
    padding: 0 12px;
    background-color: var(--m-bg-color-container);
    border-bottom: 1px solid var(--m-border-level-1-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }

  &__nav-back {
    width: 32px;
    height: 32px;
    border: none;
    background: transparent;
    color: var(--m-text-color-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
  }

  &__nav-title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-size: 15px;
    font-weight: 700;
    color: var(--m-text-color-primary);
    max-width: 168px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 右上角仿真胶囊 */
  &__capsule {
    height: 28px;
    padding: 0 10px;
    border-radius: 999px;
    border: 1px solid var(--m-border-level-1-color);
    background-color: rgb(255 255 255 / 65%);
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  &__capsule-dots {
    display: inline-flex;
    align-items: center;
    gap: 3px;

    i {
      width: 3.5px;
      height: 3.5px;
      border-radius: 50%;
      background-color: var(--m-text-color-primary);
      display: block;

      &:nth-child(2) {
        width: 5px;
        height: 5px;
      }
    }
  }

  &__capsule-divider {
    width: 1px;
    height: 13px;
    background-color: var(--m-border-level-1-color);
  }

  &__capsule-circle {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1.5px solid var(--m-text-color-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;

    i {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background-color: var(--m-text-color-primary);
      display: block;
    }
  }

  /* 隔离屏幕区 */
  &__screen {
    position: relative;
    flex: 1;
    min-height: 0;
    background-color: var(--m-bg-color-page);
    overflow: hidden;
    transform: translateZ(0);
    contain: layout paint;
  }

  &__scroll {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 16px 14px 32px;
  }

  &__home-indicator {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 8px;
    display: flex;
    justify-content: center;
    pointer-events: none;

    span {
      width: 118px;
      height: 4px;
      border-radius: 999px;
      background-color: rgb(0 0 0 / 18%);
    }
  }

  &__fallback {
    padding: 56px 20px;
    text-align: center;
    color: var(--m-text-color-secondary);
    font-size: 13px;
  }

  &__fallback-title {
    margin: 0 0 8px;
    font-size: 15px;
    font-weight: 700;
    color: var(--m-text-color-primary);
  }
}

.m-theme-dark {
  .phone-sim__capsule {
    background-color: rgb(255 255 255 / 8%);
  }

  .phone-sim__home-indicator span {
    background-color: rgb(255 255 255 / 24%);
  }
}
</style>
