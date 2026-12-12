import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BrowserMockup, ButtonLink, PageIntro, Pill } from '../components/SiteShell';
import { projects } from '../data/projects';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [tab, setTab] = useState('Problem');
  const [position, setPosition] = useState(52);
  const nextProject = useMemo(() => { const index = projects.findIndex((item) => item.slug === slug); return projects[(index + 1) % projects.length]; }, [slug]);
  if (!project) return <PageIntro eyebrow="404 · Case study" title="That project is not in the archive." copy="The sample case study may have moved. Return to the work index to browse the current selection." actions={<ButtonLink to="/work">Back to work ↗</ButtonLink>} />;
  const tabCopy = { Problem: project.problem, Solution: project.solution, Result: project.outcome };
  return <>
    <PageIntro eyebrow={`${project.category} · ${project.client}`} title={<>{project.title}<em> in context.</em></>} copy={project.summary} actions={<ButtonLink to="/contact">Discuss a similar project <span>↗</span></ButtonLink>} note={<span className="sample-callout">Sample case study · replace with verified client permission and results.</span>} />
    <section className="shell section-pad"><div className="case-study-panel panel"><div className="case-copy"><div className="pill-row">{Object.keys(tabCopy).map((name) => <Pill key={name} active={tab === name} onClick={() => setTab(name)}>{name}</Pill>)}</div><h2>{tab}</h2><p className="lede">{tabCopy[tab]}</p><div className="result-cards">{project.resultCards.map(([value, label]) => <div key={label}><strong>{value}</strong><small>{label}</small></div>)}</div></div><div className="before-after"><div className="ba-frame"><div className="ba-before"><span>Before</span><div><strong>{project.before}</strong><small>Sample starting point</small></div></div><div className="ba-after" style={{ clipPath: `inset(0 0 0 ${position}%)` }}><span>After</span><div><strong>{project.after}</strong><small>Sample direction</small></div></div><div className="ba-divider" style={{ left: `${position}%` }}></div></div><label className="sr-only" htmlFor="before-after-range">Compare before and after</label><input id="before-after-range" className="ba-range" type="range" min="5" max="95" value={position} onChange={(event) => setPosition(Number(event.target.value))} /></div></div></section>
    <section className="shell case-meta-grid"><div className="panel"><p className="eyebrow">Stack used</p><h3>Built with a maintainable handoff.</h3><div className="stack-row stack-row-large">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></div><div className="panel"><p className="eyebrow">Client voice</p><h3>{project.quote}</h3><p className="muted">Sample quote placeholder pending permission.</p></div><Link className="panel next-project" to={`/work/${nextProject.slug}`}><p className="eyebrow">Next project</p><h3>{nextProject.title}</h3><span>Open case study ↗</span></Link></section>
  </>;
}
