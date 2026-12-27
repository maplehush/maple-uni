import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const docsDir = path.join(rootDir, 'docs');
const demosDir = path.join(docsDir, '.vitepress/theme/demos');
const FORBIDDEN_PATTERNS = [
  { name: 'WXML usingComponents', regex: /\busingComponents\b/ },
  { name: 'WXML 事件绑定 bind:', regex: /\bbind:[a-z-]+/ },
  { name: 'WXML 指令', regex: /\bwx:(?:for|if|elif|else)\b/ },
  { name: '小程序 externalClasses', regex: /\bexternalClasses\b/ },
  { name: '小程序 setData', regex: /\bthis\.setData\b/ },
  { name: '混合维度标题', regex: /(?:^#{1,6}\s*|\btitle=["'])(?:尺寸与形状|禁用与加载|所有状态)/m },
  { name: '内部开发阶段字眼', regex: /\b(?:Batch|Phase|Stage)\b/i },
];

const catalogSource = fs.readFileSync(path.join(docsDir, '.vitepress/data/catalog.generated.ts'), 'utf8');
// Catalog exports both groups and a flat list; count each component only once.
const ids = [...new Set([...catalogSource.matchAll(/"id":\s*"([^"]+)"/g)].map((m) => m[1]))];
const registrySource = fs.readFileSync(path.join(demosDir, 'registry.ts'), 'utf8');
const imports = new Map(
  [...registrySource.matchAll(/import\s+(\w+)\s+from\s+['"]([^'"]+\.vue)['"]/g)].map((m) => [m[1], m[2]])
);
const registryBody = registrySource.match(/export const DEMO_REGISTRY[^=]*=\s*\{([\s\S]*?)\}/)?.[1] ?? '';
const registry = new Map(
  [...registryBody.matchAll(/(?:['"]([^'"]+)['"]|([\w-]+))\s*:\s*(\w+)/g)].map((m) => [m[1] || m[2], m[3]])
);
const errors = [];
let readyCount = 0;
let demoCount = 0;

function scan(content, label) {
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) errors.push(`[${label}] 命中禁用规则：${rule.name}`);
  }
}
function scenes(content, tag, label) {
  const values = [...content.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'g'))].map(
    (m) => m[0].match(/\bscene-id\s*=\s*["']([^"']*)["']/)?.[1] ?? ''
  );
  if (!values.length) errors.push(`[${label}] 缺少 ${tag} 场景`);
  if (values.some((id) => !id.trim())) errors.push(`[${label}] scene-id 不能为空或缺失`);
  const dupes = [...new Set(values.filter((id, index) => values.indexOf(id) !== index))];
  if (dupes.length) errors.push(`[${label}] 重复 scene-id：${dupes.join(', ')}`);
  return new Set(values);
}

for (const id of ids) {
  const mdPath = path.join(docsDir, 'components', `${id}.md`);
  if (!fs.existsSync(mdPath)) {
    errors.push(`[${id}.md] 缺少组件入口`);
    continue;
  }
  const content = fs.readFileSync(mdPath, 'utf8');
  scan(content, `${id}.md`);
  const symbol = registry.get(id);
  const relativeDemo = imports.get(symbol);
  const demoPath = relativeDemo && path.resolve(demosDir, relativeDemo);
  const hasDemo = Boolean(demoPath && fs.existsSync(demoPath));
  if (hasDemo) demoCount += 1;
  if (content.includes('<!-- catalog-placeholder -->')) {
    if (symbol) errors.push(`[${id}.md] 已注册演示，但文档仍为占位页`);
    continue;
  }
  readyCount += 1;
  const docScenes = scenes(content, 'DemoCard', `${id}.md`);
  if (!hasDemo) {
    errors.push(`[${id}.md] 未注册交互演示或演示文件不存在`);
    continue;
  }
  const demoContent = fs.readFileSync(demoPath, 'utf8');
  scan(demoContent, relativeDemo);
  const demoScenes = scenes(demoContent, 'DemoSection', relativeDemo);
  for (const scene of docScenes) {
    if (!demoScenes.has(scene)) errors.push(`[${id}.md] 演示缺少 scene-id：${scene}`);
  }
  for (const scene of demoScenes) {
    if (!docScenes.has(scene)) errors.push(`[${id}.md] 文档缺少 scene-id：${scene}`);
  }
}
for (const id of registry.keys()) {
  if (!ids.includes(id)) errors.push(`[registry.ts] 未知组件：${id}`);
}
if (process.argv.includes('--complete') && (readyCount !== ids.length || demoCount !== ids.length)) {
  errors.push(`[coverage] 完整覆盖要求 ${ids.length} 套文档与演示全部完成`);
}
console.log(
  `[verify-docs] 当前进度：${readyCount} / ${ids.length} 套组件文档已完成，${demoCount} / ${ids.length} 套演示已注册`
);
if (errors.length) {
  console.error('\n[verify-docs] 发现以下规范问题：');
  for (const error of errors) console.error(`  - ${error}`);
  process.exitCode = 1;
} else {
  console.log('[verify-docs] 已完成文档与演示全部通过规范体检！');
}
