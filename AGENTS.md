# AGENTS.md — Maple Uni 工程协作规范

## 1. 定位与目标平台
- **包名**：`maple-uni`；**统一前缀**：标签 `m-*`、样式类 `.m-*`、设计变量 `--m-*`。
- **目标平台**：仅支持 **微信小程序（`MP-WEIXIN`）** 与 **支付宝小程序（`MP-ALIPAY`）**；不做 App / nvue 兼容。
- **架构**：Vue 3 `<script setup lang="ts">` + Vite + Sass + `easycom` 按需引入。
- **默认主色**：`#1677ff`（三层 `--m-*` CSS Token，内置浅/深双色）。

## 2. 跨端与组件开发红线
1. **组件目录约定**：所有组件必须放在 `packages/maple-uni/components/m-<name>/m-<name>.vue`，以兼容 `easycom` 正则 `^m-(.*)`。
2. **禁止使用微信专属 `externalClasses`**：统一定制入口为 `customClass`（`string`）与 `customStyle`（`string | CSSProperties`）。
3. **虚拟节点与支付宝兜底**：组件声明 `options: { virtualHost: true, addGlobalClass: true, styleIsolation: 'shared' }`；对行内/Flex 布局敏感组件必须写 `:host` 兜底样式，防止支付宝端多余宿主标签破坏布局。
4. **禁止废弃系统 API**：严禁调用 `uni.getSystemInfoSync()`，系统与胶囊尺寸一律走 `common/platform/system.ts` 中的 `getNavMetrics()`。
5. **禁止小写 `rgba(var(...))`**：所有半透明 Token 必须使用现代 CSS 语法 `rgb(var(--m-primary-rgb) / 12%)`。
6. **文档策略**：`docs/` 目录暂不开发，等核心组件成型后再统一挂载 VitePress（目标路径 `ui.maplehush.cn/uni/`）。

## 3. 交付前必跑门禁（必须 0 errors, 0 warnings）
```bash
pnpm check