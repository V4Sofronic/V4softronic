import { z } from 'zod';

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imageSchema = z.object({
  path: z.string().regex(/^\/projects\/[a-z0-9-]+\/[a-z0-9-]+\.(?:avif|webp|png|jpe?g|svg)$/i, 'must use /projects/[slug]/[name].[jpg|png|webp|avif|svg]'),
  alt: z.string({ error: 'alt text is required' }).trim().min(1, 'alt text is required'),
  width: z.number().int().positive(),
  height: z.number().int().positive()
});

export const projectCategories = ['Web apps', 'E-commerce', 'Brand', 'UI/UX', 'Local business'];

export const projectSchema = z.object({
  slug: z.string().regex(slugPattern, 'must be URL-safe lowercase words separated by hyphens'),
  title: z.string().trim().min(1),
  shortDescription: z.string().trim().min(1),
  client: z.string().trim().min(1),
  categories: z.array(z.enum(projectCategories)).min(1),
  date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'must use YYYY-MM format').optional(),
  impactScore: z.number().finite().nonnegative().optional(),
  impactLabel: z.string().trim().min(1).optional(),
  featured: z.boolean(),
  featuredHome: z.boolean(),
  cover: imageSchema,
  gallery: z.array(imageSchema),
  logo: imageSchema.optional(),
  stack: z.array(z.string().trim().min(1)),
  liveUrl: z.string().url().refine((value) => /^https?:\/\//i.test(value), 'must use http or https').optional(),
  previewImage: imageSchema.optional(),
  previewUrl: z.string().url().refine((value) => /^https?:\/\//i.test(value), 'must use http or https').optional(),
  caseStudy: z.object({
    problem: z.string().trim().min(1),
    solution: z.string().trim().min(1),
    result: z.string().trim().min(1),
    services: z.array(z.string().trim().min(1)).min(1),
    duration: z.string().trim().min(1).optional()
  }),
  results: z.array(z.object({
    value: z.string().trim().min(1),
    label: z.string().trim().min(1),
    verified: z.boolean(),
    source: z.string()
  })),
  beforeImage: imageSchema.optional(),
  afterImage: imageSchema.optional(),
  testimonial: z.object({
    quote: z.string().trim().min(1),
    name: z.string().trim().min(1),
    role: z.string().trim().min(1),
    permissionGranted: z.boolean()
  }).optional(),
  status: z.enum(['published', 'draft']),
  sample: z.boolean().default(false)
}).superRefine((project, context) => {
  const verifiedResults = project.results.filter((result) => result.verified);
  if ((project.impactLabel || project.impactScore !== undefined) && !verifiedResults.length) {
    context.addIssue({ code: 'custom', path: ['impactScore'], message: 'impact score and label require at least one verified result' });
  }
  for (const [index, result] of project.results.entries()) {
    if (result.verified && !result.source.trim()) {
      context.addIssue({ code: 'custom', path: ['results', index, 'source'], message: 'a proof note is required for verified results' });
    }
  }
  if (Boolean(project.beforeImage) !== Boolean(project.afterImage)) {
    context.addIssue({ code: 'custom', path: ['afterImage'], message: 'beforeImage and afterImage must be provided together' });
  }
  if (project.sample && project.status !== 'draft') {
    context.addIssue({ code: 'custom', path: ['status'], message: 'sample projects must remain drafts' });
  }
});

export function formatProjectIssues(filename, issues) {
  const details = issues.map((issue) => `  - ${issue.path.join('.') || 'project'}: ${issue.message}`).join('\n');
  return `Invalid project content in ${filename}:\n${details}`;
}
