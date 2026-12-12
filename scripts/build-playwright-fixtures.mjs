import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.env.V4_PROJECTS_DIR = path.join(root, 'tests/fixtures/projects');
await build({ configFile: path.join(root, 'client/vite.config.js'), mode: 'production' });
execFileSync(process.execPath, [path.join(root, 'scripts/prerender.mjs')], { cwd: root, stdio: 'inherit', env: process.env });
