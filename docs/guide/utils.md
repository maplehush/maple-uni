# 工具函数与 Composables

`maple-uni/utils` 提供一套专为 Vue 3 与小程序设计的轻量工具层，全部采用**纯 ESM 具名导出**，支持 Vite 自动 Tree-shaking，按需引入零多余体积。

## 按需引入

```ts
import { deepClone, deepMerge, debounce, formatPrice, isPlateNumber, useRect, useStorage } from 'maple-uni/utils';
```

## 对象与函数

| 方法            | 签名                                 | 说明                                                         |
| --------------- | ------------------------------------ | ------------------------------------------------------------ |
| `shallowClone`  | `<T>(source: T) => T`                | 浅克隆对象、数组、Date、RegExp、Map、Set                     |
| `deepClone`     | `<T>(source: T) => T`                | 深克隆（支持循环引用，不依赖低版本受限的 `structuredClone`） |
| `deepMerge`     | `<T>(target: T, ...sources) => T`    | 递归深合并对象，内置原型污染防护                             |
| `pick` / `omit` | `(source, keys) => Partial`          | 提取或排除指定属性                                           |
| `debounce`      | `(fn, wait?, options?) => Debounced` | 防抖函数，支持 `.cancel()` 与 `.flush()`                     |
| `throttle`      | `(fn, wait?) => Throttled`           | 节流函数，支持 `.cancel()` 与 `.flush()`                     |
| `sleep`         | `(ms: number) => Promise<void>`      | 异步延时                                                     |

## 格式化、校验与路由

| 方法                                                           | 说明                                                      |
| -------------------------------------------------------------- | --------------------------------------------------------- |
| `formatPrice(val, options?)`                                   | 金额千分位格式化，支持 `symbol` 与 `fromCents`（分转元）  |
| `formatDate(input, pattern?)`                                  | 轻量日期格式化（默认 `YYYY-MM-DD HH:mm:ss`）              |
| `maskPhone` / `maskName` / `maskIdCard`                        | 手机号、姓名、身份证号脱敏                                |
| `isPhone` / `isEmail` / `isUrl` / `isIdCard` / `isPlateNumber` | 常用业务格式校验（含 18 位身份证校验码与燃油/新能源车牌） |
| `buildQuery` / `parseQuery` / `appendQuery`                    | 小程序路由查询参数序列化与安全解析                        |
| `addUnit` / `rpxToPx` / `pxToRpx` / `styleToString`            | 样式单位与对象样式字符串转换                              |

## 双端运行时与 Composables

```vue
<script setup lang="ts">
import { onMounted } from 'vue';
import { copyText, useDebounceFn, useRect, useStorage } from 'maple-uni/utils';

const { getRect } = useRect();
const { data: keyword } = useStorage('search_history_last', '', { ttl: 24 * 60 * 60 * 1000 });

const onSearch = useDebounceFn((val: string) => {
  keyword.value = val;
}, 300);

async function onCopy() {
  await copyText('https://static.maplehush.cn/ui/uni/');
}

onMounted(async () => {
  const rect = await getRect('.header-box');
  console.log(rect?.height);
});
</script>
```

## 平台支持矩阵

<PlatformTable
  :rows="[
    { platform: '微信小程序', status: 'unverified', note: '已提供运行时封装与 Mock 单测，微信真机待验证' },
    { platform: '支付宝小程序', status: 'unverified', note: '胶囊几何与震动提供降级兜底，支付宝真机待验证' },
    { platform: '浏览器 / Node 单测', status: 'limited', note: '纯 TS 工具与 useDebounceFn 原生运行；uni.* 相关能力仅小程序端生效' }
  ]"
/>
