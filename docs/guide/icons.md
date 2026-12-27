---
title: 图标指南
description: 使用 Lucide 子集字体，让图标轻量而一致
---
# 图标指南

`m-icon` 使用 Lucide 子集字体，字体以 Base64 WOFF2 内嵌。项目只保留实际需要的图标名称，减少无关字形。

## 基础用法

```vue
<m-icon name="heart" />
<m-icon name="search" size="40rpx" color="var(--m-primary-color)" />
<m-icon name="chevron-right" size="32rpx" />
```

`size` 支持数字或带单位的字符串，数字按 rpx 处理。默认尺寸为 `36rpx`。

## 旋转与加载

```vue
<m-icon name="loader-circle" :spin="true" />
<m-icon name="chevron-right" custom-style="transform: rotate(90deg);" />
```

连续旋转使用 `spin`；静态角度通过 `customStyle` 配置。当前组件没有独立的 `rotate` 参数。

## 图片图标

传入包含路径的本地图片地址，组件会进入图片模式：

```vue
<m-icon name="/static/brand.png" size="48rpx" />
```

图片模式的宽高跟随 `size`，字体图标的 `color` 不会自动给图片着色。

## 扩展 Lucide 子集

在本仓库开发组件时，编辑 `packages/maple-uni/components/m-icon/icons.config.json`，追加 Lucide 中存在的名称，再从根目录运行：

```bash
pnpm build:icons
```

脚本会校验名称，并重新生成 `font.scss` 和 `types.ts`。不要手工修改生成文件；不要用相似图标名冒充已经存在的图标。

业务自己的图标字体可以用 `prefix` 指定类名前缀，并由业务加载相应字体与字形样式：

```vue
<m-icon prefix="biz-icon" name="order" />
```

这个例子依赖业务自行提供 `.biz-icon-order` 字形规则与字体文件。内置 `.m-icon-glyph` 声明了字体族；业务自定义字体需使用更具体的选择器覆写：

```scss
.m-icon-glyph.biz-icon-order {
  font-family: 'biz-icons', sans-serif !important;
}
```

字形的 `content` 应取自业务真实字体映射，不要沿用示意码点。可用的内置名称以 `MIconName` 与图标配置文件为准。

## 点击事件

`click` 的参数是 `{ name: string }`，并非小程序原生 `detail` 包装。给独立的图标操作提供明确的点击区域和可访问名称。
