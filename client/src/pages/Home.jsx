import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrowserMockup, ButtonLink, SectionHeading, StatusChip } from '../components/SiteShell';
import { useSound } from '../components/SoundContext';
import ProjectImage from '../components/ProjectImage';
import { projects } from '../data/projects';
import { getStudioStatus } from '../lib/site';

const trustMessages = [
  'Selected for local growth',
  'Built for conversion',
  'Designed for trust',
  'Launched with QA',
  'UI/UX design',
  'Custom web development',
  'E-commerce',
  'Brand systems',
  'Conversion strategy',
  'Launch & support',
  'Shopify stores',
  'WordPress websites'
];

const services = [
  ['UI/UX design', 'Research-led interfaces.'],
  ['E-commerce', 'Speed and checkout trust.'],
  ['Brand systems', 'Logos, type, tokens.'],
  ['Launch and support', 'QA, monitoring, retainers.']
];

const steps = [
  ['01', 'Discovery', 'Goals and market'], ['02', 'Flows', 'Journeys and sitemap'], ['03', 'Wireframes', 'Structure first'], ['04', 'Mockups', 'High-fidelity UI'], ['05', 'Prototyping', 'Test on devices'], ['06', 'Launch', 'QA and handover']
];

export default function Home() {
  const [domain, setDomain] = useState('');
  const [trustPaused, setTrustPaused] = useState(false);
  const navigate = useNavigate();
  const { reduceMotion } = useSound();
  const status = getStudioStatus();
  const featuredProjects = projects.filter((project) => project.featuredHome)
    .sort((left, right) => (right.date || '').localeCompare(left.date || ''))
    .slice(0, 3);
  return <>
    <section className="home-hero shell section-pad">
      <div className="hero-copy"><p className="eyebrow">Web design & engineering agency</p><h1>Websites that earn trust <em>before the first call.</em></h1><p className="lede">Fast, conversion-first websites and web apps for growing brands, built by one accountable team.</p><div className="intro-actions"><ButtonLink to="/contact">Start a project <span>↗</span></ButtonLink><ButtonLink to="/work" variant="ghost">See our work <span>↗</span></ButtonLink></div><form className="domain-quick-check" onSubmit={(event) => { event.preventDefault(); navigate(`/domains${domain ? `?name=${encodeURIComponent(domain)}` : ''}`); }}><span className="domain-prefix">www.</span><input value={domain} onChange={(event) => setDomain(event.target.value)} placeholder="Type your business name to check a domain…" aria-label="Business name for domain check" /><button type="submit">Check domain <span>↗</span></button></form></div>
      <div className="hero-visual"><div className="hero-note note-top">Selected for local growth <span>◆</span></div><div className="hero-plate"><div className="plate-glow"></div><div className="hero-browser"><div className="mini-bar"><i></i><i></i><i></i></div><div className="mini-logo"><img src="/assets/logo.webp" alt="V4 Softronic logo" /></div><div className="mini-lines"><i></i><i></i><i></i></div></div><span className="floating-tag tag-performance">LCP <strong>Sample</strong></span><span className="floating-tag tag-status"><StatusChip open={status.open} detail="PKT studio status" /></span></div><div className="hero-note note-bottom"><span>◷</span><strong>{status.label}</strong><small>{status.detail}</small></div></div>
    </section>
    <div className="trust-strip">
      <div className="shell trust-strip-inner">
        <div className={`trust-items${reduceMotion ? ' is-static' : ''}`} role="region" aria-label="Services and delivery principles">
          <div className={`trust-track${trustPaused ? ' is-paused' : ''}`} aria-live="off">
            {[false, true].map((isClone) => <div className="trust-group" role={isClone ? undefined : 'list'} aria-hidden={isClone ? 'true' : undefined} key={String(isClone)}>
              {trustMessages.map((message) => <span className="trust-item" role={isClone ? undefined : 'listitem'} key={message}>{message}<i aria-hidden="true"></i></span>)}
            </div>)}
          </div>
        </div>
        {!reduceMotion && <button className="trust-toggle" type="button" aria-pressed={trustPaused} aria-label={trustPaused ? 'Resume services ticker' : 'Pause services ticker'} onClick={() => setTrustPaused((paused) => !paused)}>{trustPaused ? 'Resume' : 'Pause'}</button>}
      </div>
    </div>
    <section className="shell section-pad home-services-section"><div className="home-services-heading"><h2>What we build</h2><p>Six disciplines. Hover a card to hear a soft tap and see an example.</p></div><div className="services-bento"><article className="service-feature tilt-card"><div><h3>Custom web development</h3><p>Accessible Next.js builds with clean, documented code you own.</p></div><BrowserMockup label="" accent="bronze" /></article><div className="service-grid">{services.map(([title, copy]) => <Link to="/services" className="service-card tilt-card" key={title}><h3>{title}</h3><p>{copy}</p></Link>)}</div></div></section>
    {featuredProjects.length > 0 && <section className="shell section-pad">
      <SectionHeading eyebrow="Selected work" title="Proof should feel as good as the pitch." copy="Explore published projects, the decisions behind them and the outcomes clients have approved." />
      <div className="featured-grid">{featuredProjects.map((project) => <Link className="project-card tilt-card" to={`/work/${project.slug}`} key={project.slug}>
        <ProjectImage image={project.cover} sizes="(max-width: 720px) 100vw, 33vw" />
        <div className="project-card-meta"><div><h3>{project.title}</h3><p>{project.shortDescription}</p><div className="work-card-categories">{project.categories.map((category) => <span key={category}>{category}</span>)}</div></div>
          {project.results.some((result) => result.verified) && <span className="result-tag">{project.impactLabel || project.results.find((result) => result.verified).value}</span>}
        </div>
      </Link>)}</div>
      <Link className="button button-teal see-all-work" to="/work">See all work <span aria-hidden="true">↗</span></Link>
    </section>}
    <section className="shell section-pad process-section"><SectionHeading eyebrow="Our process" title="Six steps, no surprises." copy="Clear decisions, thoughtful craft and measurable outcomes at every stage." /><div className="process-line">{steps.map(([number, title, copy]) => <div className="process-step" key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></section>
    <section className="shell section-pad"><div className="comparison-grid"><div><p className="eyebrow">Why V4</p><h2>Agency thinking without agency fog.</h2><p className="lede">You get a connected team, clear decisions and a documented path from first conversation to long-term support.</p><ButtonLink to="/about" variant="ghost">Why we work this way <span>↗</span></ButtonLink></div><div className="comparison-table"><div className="comparison-header"><span>What changes</span><strong>V4 Softronic</strong><span>One-person freelance</span></div>{[['Team', 'Designers, engineers, strategists', 'One person'], ['Availability', 'Coverage during leave', 'Single point of failure'], ['Process', 'Documented six-step workflow', 'Varies by person'], ['Support', 'Post-launch retainer', 'Ad hoc']].map(([label, agency, other]) => <div className="comparison-row" key={label}><strong>{label}</strong><span>{agency}</span><span>{other}</span></div>)}</div></div></section>
    <section className="shell section-pad faq-section"><SectionHeading eyebrow="Questions, answered" title="Frequently asked." /><div className="faq-list">{[['How long does a typical project take?', 'Most marketing sites ship in 4–6 weeks. Custom platforms take longer and are scoped at discovery.'], ['What does it cost?', 'Projects start from a fixed quote after discovery, so the budget is clear before design begins.'], ['Do you work with existing brands?', 'Yes. We extend your identity or build a new system if you need one.'], ['Will I own the code?', 'Yes. You receive the full repository and documentation at launch.'], ['Do you offer support after launch?', 'Yes. Monthly retainers can cover updates, monitoring and improvements.']].map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>
    <section className="shell section-pad"><div className="cta-band"><div><p className="eyebrow">Have a project in mind?</p><h2>Let’s make the first step useful.</h2><p>Tell us what needs to work better. We’ll reply with a clear next step.</p></div><ButtonLink to="/contact" variant="light">Start a project <span>↗</span></ButtonLink></div></section>
  </>;
}
