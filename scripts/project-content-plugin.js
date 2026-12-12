import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { getProjectImages } from '../content/projects/load-projects.js';
import { projectCategories } from '../content/projects/project-schema.js';

const imageWidths = [480, 960, 1600];
const imageVariants = (image) => imageWidths.filter((width) => width <= image.width);
const virtualId = 'virtual:v4-projects';
const resolvedVirtualId = `\0${virtualId}`;

function projectImagePaths(projects) {
  const images = new Map();
  for (const project of projects) {
    for (const image of getProjectImages(project)) images.set(image.path, image);
  }
  return images;
}

export function projectContentPlugin(projects, mode) {
  const visibleProjects = mode === 'production'
    ? projects.filter((project) => project.status === 'published')
    : projects;

  return {
    name: 'v4-project-content',
    enforce: 'pre',
    resolveId(source) {
      return source === virtualId ? resolvedVirtualId : null;
    },
    load(id) {
      if (id !== resolvedVirtualId) return null;
      return `export const projects = ${JSON.stringify(visibleProjects)};\nexport const projectCategories = ${JSON.stringify(['All', ...projectCategories])};`;
    },
    async generateBundle() {
      for (const [imagePath, image] of projectImagePaths(visibleProjects)) {
        const sourcePath = path.resolve('client/public', `.${imagePath}`);
        let metadata;
        try {
          const stats = await fs.stat(sourcePath);
          if (stats.size > 300 * 1024) {
            this.warn(`Project image ${imagePath} is ${(stats.size / 1024).toFixed(0)}KB; optimize it below 300KB.`);
          }
          metadata = await sharp(sourcePath).metadata();
        } catch (error) {
          if (error.code === 'ENOENT') {
            this.warn(`Project image is missing: ${sourcePath}`);
            continue;
          }
          throw error;
        }

        if (metadata.width !== image.width || metadata.height !== image.height) {
          this.error(`Project image dimensions do not match content for ${imagePath}: declared ${image.width}x${image.height}, actual ${metadata.width}x${metadata.height}.`);
        }

        const extension = path.extname(imagePath);
        const basePath = imagePath.slice(1, -extension.length);
        for (const width of imageVariants(image)) {
          const resized = sharp(sourcePath).resize({ width, withoutEnlargement: true });
          const avif = await resized.clone().avif({ quality: 55 }).toBuffer();
          const webp = await resized.clone().webp({ quality: 74 }).toBuffer();
          this.emitFile({ type: 'asset', fileName: `${basePath}-${width}w.avif`, source: avif });
          this.emitFile({ type: 'asset', fileName: `${basePath}-${width}w.webp`, source: webp });
        }
      }
    }
  };
}
