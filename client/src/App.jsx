import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { SiteShell } from './components/SiteShell';
import Home from './pages/Home';
import Work from './pages/Work';
import CaseStudy from './pages/CaseStudy';
import Services from './pages/Services';
import Process from './pages/Process';
import Domains from './pages/Domains';
import Blog from './pages/Blog';
import Article from './pages/Article';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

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
    const base = Object.entries(titles).find(([path]) => path !== '/' && location.pathname.startsWith(path))?.[1] || titles[location.pathname] || ['Page not found — V4 Softronic', 'The page you requested could not be found.'];
    document.title = base[0];
    document.querySelector('meta[name="description"]')?.setAttribute('content', base[1]);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  return null;
}

export default function App() {
  return <><Metadata /><SiteShell><Routes><Route path="/" element={<Home />} /><Route path="/work" element={<Work />} /><Route path="/work/:slug" element={<CaseStudy />} /><Route path="/services" element={<Services />} /><Route path="/process" element={<Process />} /><Route path="/domains" element={<Domains />} /><Route path="/blog" element={<Blog />} /><Route path="/blog/:slug" element={<Article />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></SiteShell></>;
}
