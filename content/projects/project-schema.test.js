import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { loadProjects } from './load-projects.js';
import { projectSchema } from './project-schema.js';
import { projectContentPlugin } from '../../scripts/project-content-plugin.js';

const samplePath = new URL('./sample-project.json', import.meta.url);

test('loads the sample project as draft content', async () => {
  const projects = await loadProjects();
  const sample = projects.find((project) => project.sample);
  assert.ok(sample);
  assert.equal(sample.status, 'draft');
});

test('rejects missing required fields with a readable schema path', async () => {
  const sample = JSON.parse(await fs.readFile(samplePath, 'utf8'));
  delete sample.caseStudy.solution;
  const result = projectSchema.safeParse(sample);
  assert.equal(result.success, false);
  assert.ok(result.error.issues.some((issue) => issue.path.join('.') === 'caseStudy.solution'));
});

test('project loading fails the build input when a required field is missing', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'v4-project-content-'));
  try {
    const sample = JSON.parse(await fs.readFile(samplePath, 'utf8'));
    delete sample.cover.alt;
    await fs.writeFile(path.join(directory, 'broken-project.json'), JSON.stringify(sample));
    await assert.rejects(loadProjects(directory), /cover\.alt: alt text is required/);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});

test('Vite production build fails clearly when required project content is missing', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'v4-project-build-'));
  try {
    const sample = JSON.parse(await fs.readFile(samplePath, 'utf8'));
    delete sample.caseStudy.solution;
    await fs.writeFile(path.join(directory, 'broken-project.json'), JSON.stringify(sample));
    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
    const result = spawnSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--config', 'client/vite.config.js'], {
      cwd: root,
      env: { ...process.env, V4_PROJECTS_DIR: directory },
      encoding: 'utf8',
      timeout: 30000
    });
    assert.notEqual(result.status, 0);
    assert.match(`${result.stdout}\n${result.stderr}`, /caseStudy\.solution/);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});

test('rejects mismatched before and after images', async () => {
  const sample = JSON.parse(await fs.readFile(samplePath, 'utf8'));
  sample.beforeImage = sample.cover;
  const result = projectSchema.safeParse(sample);
  assert.equal(result.success, false);
  assert.ok(result.error.issues.some((issue) => issue.path[0] === 'afterImage'));
});

test('production client data excludes all drafts', async () => {
  const projects = await loadProjects();
  const plugin = projectContentPlugin(projects, 'production');
  const moduleId = plugin.resolveId('virtual:v4-projects');
  const moduleCode = plugin.load(moduleId);
  assert.ok(moduleCode.includes('allure-beauty-studio'));
  assert.ok(!moduleCode.includes('sample-project'));
});
