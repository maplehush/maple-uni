# maple-uni

面向微信与支付宝小程序的 Vue 3 / TypeScript 组件库，支持 Uni-app easycom 按需引入。

## 安装

```bash
pnpm add maple-uni
pnpm add -D sass
```

需要 Uni-app Vue 3 项目及 Vue 3.4 或更新版本。本包发布 Vue、TypeScript 与 SCSS 源码，由项目的 Uni-app / Vite 工具链编译。

## 使用组件

在项目 `pages.json` 中配置：

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^m-(.*)": "maple-uni/components/m-$1/m-$1.vue"
    }
  }
}
```

在项目 `App.vue` 的样式块中引入：

```scss
@use 'maple-uni/styles/tokens.scss';
```

页面中使用：

```vue
<template>
  <m-button color="primary">按钮</m-button>
</template>
```

## 工具函数

```ts
import { deepClone, formatPrice, useStorage } from 'maple-uni/utils';

const price = formatPrice(1299.5);
const data = deepClone({ count: 1 });
```

平台工具中的存储、节点测量与剪贴板等能力需要小程序运行环境。

源码、示例与完整文档：[GitHub](https://github.com/maplehush/maple-uni)。

## 仓库打包与发布

在仓库根目录执行（支持 `npm run <命令>` 或 `pnpm <命令>`）：

| 命令               | 作用                                                                 |
| ------------------ | -------------------------------------------------------------------- |
| `pnpm pack:check`  | 预览发布文件清单，不生成压缩包、不发布                               |
| `pnpm pack:lib`    | 在仓库根目录生成 `maple-uni-<版本>.tgz`                              |
| `pnpm publish:lib` | 运行项目检查和单测，重新打包后发布该压缩包到 npm，使用 `latest` 标签 |

发布前先执行 `npm login`，并确认 `packages/maple-uni/package.json` 中的版本号尚未发布。
