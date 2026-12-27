import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const pkgPath = path.join(rootDir, 'packages/maple-uni/package.json');
const componentsDir = path.join(rootDir, 'packages/maple-uni/components');
const registryPath = path.join(rootDir, 'playground/src/registry.ts');
const outputPath = path.join(rootDir, 'docs/.vitepress/data/catalog.generated.ts');

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const version = pkg.version || '0.1.0';

// 统计真实组件目录数（m-*）
const componentDirCount = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name.startsWith('m-')).length;

// 从 playground/src/registry.ts 解析 DEMO_CATEGORIES 数组
const registrySource = fs.readFileSync(registryPath, 'utf8');
const match = registrySource.match(/export const DEMO_CATEGORIES:\s*DemoCategoryMeta\[\]\s*=\s*(\[[\s\S]*?\n\]);/);

if (!match) {
  throw new Error('[sync-catalog] 未能在 playground/src/registry.ts 中解析到 DEMO_CATEGORIES');
}

// 安全求值纯字面量数组
const categories = new Function(`return ${match[1]};`)();

const docEntryCount = categories.reduce((sum, cat) => sum + cat.items.length, 0);

const normalized = categories.map((cat) => ({
  key: cat.key,
  title: cat.title,
  desc: cat.desc,
  items: cat.items.map((item) => ({
    id: item.id,
    name: item.name,
    title: item.title,
    tag: item.tag,
    desc: item.desc,
    category: cat.key,
    categoryTitle: cat.title,
    link: `/components/${item.id}`,
  })),
}));

const flatComponents = normalized.flatMap((cat) => cat.items);

const content = `/* eslint-disable */
// 本文件由 docs/scripts/sync-catalog.mjs 自动生成，请勿手动修改

export interface DocComponentItem {
  id: string;
  name: string;
  title: string;
  tag: string;
  desc: string;
  category: string;
  categoryTitle: string;
  link: string;
}

export interface DocCategoryGroup {
  key: string;
  title: string;
  desc: string;
  items: DocComponentItem[];
}

export const CATALOG_STATS = {
  version: ${JSON.stringify(version)},
  categoryCount: ${normalized.length},
  docEntryCount: ${docEntryCount},
  componentDirCount: ${componentDirCount},
} as const;

export const DOC_CATEGORIES: DocCategoryGroup[] = ${JSON.stringify(normalized, null, 2)};

export const DOC_COMPONENTS: DocComponentItem[] = ${JSON.stringify(flatComponents, null, 2)};
`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, content, 'utf8');
console.log(
  `[sync-catalog] 已同步 v${version} · ${normalized.length} 分类 · ${docEntryCount} 文档主入口 · ${componentDirCount} 组件目录`
);

const componentPagesDir = path.join(rootDir, 'docs/components');
fs.mkdirSync(componentPagesDir, { recursive: true });
for (const item of flatComponents) {
  const pagePath = path.join(componentPagesDir, `${item.id}.md`);
  const marker = '<!-- catalog-placeholder -->';
  if (fs.existsSync(pagePath) && !fs.readFileSync(pagePath, 'utf8').includes(marker)) continue;
  fs.writeFileSync(
    pagePath,
    `---
title: ${JSON.stringify(`${item.name} ${item.title}`)}
description: ${JSON.stringify(item.desc)}
component: ${item.id}
---
${marker}
# ${item.name} ${item.title}

${item.desc}

\`${item.tag}\`

## 组件概览

此入口属于「${item.categoryTitle}」。完整 API 与浏览器交互示例正在整理，可先通过小程序展台体验组件。

## 使用准备

参阅[快速开始](/guide/getting-started)配置 easycom，并通过[主题定制](/guide/theming)接入设计 Token。

## 平台说明

正式目标平台为微信与支付宝小程序。原生手势、胶囊、授权及分享行为需以对应平台的实际运行结果为准。
`
  );
}
