import fs from 'node:fs/promises';
import path from 'node:path';
import { loadProjects } from '../content/projects/load-projects.js';
import { posts } from '../client/src/data/blog.js';

const dist = path.resolve('dist/client');
const origin = process.env.PUBLIC_ORIGIN || '';
const projects = (await loadProjects()).filter((project) => project.status === 'published');
const routeMeta = [
  ['/', 'V4 Softronic — websites that earn trust', 'Design and engineering for growing brands.', null, null],
  ['/work', 'Work — V4 Softronic', 'Selected digital products and websites by V4 Softronic.', null, null],
  ['/services', 'Services — V4 Softronic', 'Design, development and support for websites that need to work.', null, null],
  ['/process', 'Process — V4 Softronic', 'Clear decisions, thoughtful craft and measurable outcomes.', null, null],
  ['/domains', 'Domain checker — V4 Softronic', 'Check domain availability and make ownership clear.', null, null],
  ['/blog', 'Notes — V4 Softronic', 'Practical notes on building websites that work.', null, null],
  ['/about', 'About — V4 Softronic', 'A connected design and engineering partner for growing brands.', null, null],
  ['/contact', 'Contact — V4 Softronic', 'Talk to us when it suits you.', null, null]
];
const routes = [
  ...routeMeta,
  ...projects.map((item) => [`/work/${item.slug}`, `${item.title} — V4 Softronic`, item.shortDescription, item.cover.path, item]),
  ...posts.map((item) => [`/blog/${item.slug}`, `${item.title} — V4 Softronic`, item.excerpt, null, null])
];
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
const bodyFor = (title, description) => `<main class="prerendered-content"><p class="eyebrow">V4 Softronic</p><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p><p>Design, engineering and digital strategy for growing brands.</p></main>`;
const structuredData = (project, route) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: project.title,
  description: project.shortDescription,
  ...(project.date ? { dateCreated: `${project.date}-01` } : {}),
  creator: { '@type': 'Organization', name: 'V4 Softronic' },
  image: `${origin}${project.cover.path}`,
  url: `${origin}${route}`
}).replace(/</g, '\\u003c');
const metadataFor = (html, route, title, description, image, project) => {
  let result = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(description)}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${project ? 'article' : 'website'}" />`);
  const projectMeta = image
    ? `<meta property="og:image" content="${escapeHtml(`${origin}${image}`)}" /><meta name="twitter:image" content="${escapeHtml(`${origin}${image}`)}" />`
    : '';
  const canonical = origin
    ? `<meta property="og:url" content="${escapeHtml(`${origin}${route}`)}" /><link rel="canonical" href="${escapeHtml(`${origin}${route}`)}" />`
    : '';
  const jsonLd = project ? `<script id="project-jsonld" type="application/ld+json">${structuredData(project, route)}</script>` : '';
  result = result.replace('</head>', `${projectMeta}${canonical}${jsonLd}</head>`);
  return result;
};
const base = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
for (const [route, title, description, image, project] of routes) {
  const html = metadataFor(base, route, title, description, image, project).replace('<div id="root">', `<div id="root">${bodyFor(title, description)}`);
  const folder = route === '/' ? dist : path.join(dist, route.slice(1));
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, 'index.html'), html);
}
const notFound = metadataFor(base, '/404', 'Page not found — V4 Softronic', 'The page you requested could not be found.', null, null).replace('<div id="root">', `<div id="root">${bodyFor('Page not found — V4 Softronic', 'The page you requested could not be found.')}`);
await fs.writeFile(path.join(dist, '404.html'), notFound);
const sitemapRoutes = routes.map(([route]) => route);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapRoutes.map((route) => `<url><loc>${origin ? `${origin}${route}` : route}</loc></url>`).join('')}</urlset>`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
console.log(`[prerender] generated ${routes.length} route files, sitemap.xml and robots.txt`);
