import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatProjectIssues, projectSchema } from './project-schema.js';

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));

export async function loadProjects(directory = process.env.V4_PROJECTS_DIR || projectDirectory) {
  const entries = (await fs.readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json') && !entry.name.startsWith('_'))
    .sort((left, right) => left.name.localeCompare(right.name));
  const projects = [];

  for (const entry of entries) {
    const filename = path.join(directory, entry.name);
    let raw;
    try {
      raw = JSON.parse(await fs.readFile(filename, 'utf8'));
    } catch (error) {
      throw new Error(`Could not read project content ${filename}: ${error.message}`, { cause: error });
    }

    const parsed = projectSchema.safeParse(raw);
    if (!parsed.success) throw new Error(formatProjectIssues(entry.name, parsed.error.issues));
    if (parsed.data.slug !== path.basename(entry.name, '.json')) {
      throw new Error(`Invalid project content in ${entry.name}:\n  - slug: must match the JSON filename`);
    }
    projects.push(parsed.data);
  }

  const slugs = new Set();
  for (const project of projects) {
    if (slugs.has(project.slug)) throw new Error(`Duplicate project slug "${project.slug}".`);
    slugs.add(project.slug);
  }

  const published = projects.filter((project) => project.status === 'published');
  if (published.filter((project) => project.featured).length > 1) {
    throw new Error('Project content allows only one published project with featured: true.');
  }
  if (published.filter((project) => project.featuredHome).length > 3) {
    throw new Error('Project content allows at most three published projects with featuredHome: true.');
  }
  if (projects.filter((project) => project.sample).length > 1) {
    throw new Error('Project content allows only one sample project.');
  }

  return projects;
}

export function getProjectImages(project) {
  return [
    project.cover,
    ...project.gallery,
    project.logo,
    project.previewImage,
    project.beforeImage,
    project.afterImage
  ].filter(Boolean);
}
