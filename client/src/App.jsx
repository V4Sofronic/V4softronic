import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { SiteShell } from './components/SiteShell';
import { projects } from './data/projects';

const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Services = lazy(() => import('./pages/Services'));
const Process = lazy(() => import('./pages/Process'));
const Domains = lazy(() => import('./pages/Domains'));
const Blog = lazy(() => import('./pages/Blog'));
const Article = lazy(() => import('./pages/Article'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

const titles = {
  '/': ['V4 Softronic — websites that earn trust', 'Design and engineering for growing brands.'],
  '/work': ['Work — V4 Softronic', 'Selected digital products and websites by V4 Softronic.'],
  '/services': ['Services — V4 Softronic', 'Design, development and support for websites that need to work.'],
  '/process': ['Process — V4 Softronic', 'Clear decisions, thoughtful craft and measurable outcomes.'],
  '/domains': ['Domain checker — V4 Softronic', 'Check domain availability and make ownership clear.'],
  '/blog': ['Notes — V4 Softronic', 'Practical notes on building websites that work.'],
  '/about': ['About — V4 Softronic', 'A connected design and engineering partner for growing brands.'],
  '/contact': ['Contact — V4 Softronic', 'Talk to us when it suits you.']
};

function Metadata() {
  const location = useLocation();
  useEffect(() => {
    const projectSlug = location.pathname.match(/^\/work\/([^/]+)$/)?.[1];
    const project = projects.find((item) => item.slug === projectSlug);
    const base = project
      ? [`${project.title} — V4 Softronic`, project.shortDescription]
      : Object.entries(titles).find(([path]) => path !== '/' && location.pathname.startsWith(path))?.[1] || titles[location.pathname] || ['Page not found — V4 Softronic', 'The page you requested could not be found.'];
    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element && value) {
        element = document.createElement('meta');
        const [key, name] = attribute;
        element.setAttribute(key, name);
        document.head.append(element);
      }
      if (value) element?.setAttribute('content', value);
      else element?.remove();
    };
    document.title = base[0];
    setMeta('meta[name="description"]', ['name', 'description'], base[1]);
    setMeta('meta[property="og:title"]', ['property', 'og:title'], base[0]);
    setMeta('meta[property="og:description"]', ['property', 'og:description'], base[1]);
    setMeta('meta[property="og:type"]', ['property', 'og:type'], project ? 'article' : 'website');
    setMeta('meta[property="og:url"]', ['property', 'og:url'], `${window.location.origin}${location.pathname}`);
    setMeta('meta[property="og:image"]', ['property', 'og:image'], project ? `${window.location.origin}${project.cover.path}` : null);
    setMeta('meta[name="twitter:image"]', ['name', 'twitter:image'], project ? `${window.location.origin}${project.cover.path}` : null);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = `${window.location.origin}${location.pathname}`;
    document.getElementById('project-jsonld')?.remove();
    if (project) {
      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.shortDescription,
        ...(project.date ? { dateCreated: `${project.date}-01` } : {}),
        creator: { '@type': 'Organization', name: 'V4 Softronic' },
        image: `${window.location.origin}${project.cover.path}`,
        url: `${window.location.origin}${location.pathname}`
      };
      const script = document.createElement('script');
      script.id = 'project-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.append(script);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  return null;
}

export default function App() {
  return <><Metadata /><SiteShell><Suspense fallback={<div className="shell section-pad" role="status">Loading page…</div>}><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/work" element={<Work />} />
    <Route path="/work/:slug" element={<CaseStudy />} />
    <Route path="/services" element={<Services />} />
    <Route path="/process" element={<Process />} />
    <Route path="/domains" element={<Domains />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:slug" element={<Article />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Suspense></SiteShell></>;
}
