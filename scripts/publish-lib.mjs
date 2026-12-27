import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(readFileSync(new URL('../packages/maple-uni/package.json', import.meta.url), 'utf8'));
const result = spawnSync(
  'npm',
  [
    'publish',
    `./maple-uni-${version}.tgz`,
    '--access',
    'public',
    '--tag',
    'latest',
    '--registry=https://registry.npmjs.org/',
  ],
  { cwd: root, stdio: 'inherit' }
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
