import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrowserMockup, PageIntro, Pill, SectionHeading } from '../components/SiteShell';
import { projectCategories, projects } from '../data/projects';

export default function Work() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('newest');
  const [ringIndex, setRingIndex] = useState(0);
  const filtered = useMemo(() => { const list = filter === 'All' ? [...projects] : projects.filter((project) => project.category === filter); return sort === 'impact' ? list.sort((a, b) => b.metric - a.metric) : list; }, [filter, sort]);
  const ring = [projects[(ringIndex + projects.length - 1) % projects.length], projects[ringIndex % projects.length], projects[(ringIndex + 1) % projects.length]];
  return <>
    <PageIntro eyebrow="Selected work · all results marked sample" title={<>Work we are proud to <em>put our name on.</em></>} copy="Filter by type. Every project shows the outcome it was designed to move and the stack behind it. Verified results will replace the sample labels when approved." />
    <section className="shell section-pad work-controls"><div className="pill-row">{projectCategories.map((category) => <Pill key={category} active={filter === category} onClick={() => setFilter(category)}>{category}</Pill>)}</div><label className="sort-control">Sort <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Newest</option><option value="impact">Most impact</option></select></label></section>
    <section className="shell work-grid-section"><div className="work-grid">{filtered.map((project, index) => <Link className={`work-card ${index === 0 ? 'work-card-featured' : ''} tilt-card`} to={`/work/${project.slug}`} key={project.slug}><BrowserMockup label={project.title} accent={project.accent} /><div className="work-card-body"><div><h2>{project.title}</h2><p>{project.summary}</p></div><span className="result-tag">{project.result}</span><div className="stack-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>{index === 0 && <div className="preview-note"><strong>Live preview on hover</strong><span>Scroll the result inside a frame, with the key result and a short summary.</span></div>}</div>{index === 0 && <span className="button button-teal card-button">View case study ↗</span>}</Link>)}</div></section>
    <section className="shell section-pad ring-section"><SectionHeading eyebrow="CSS 3D showcase" title="A small ring of selected screens." copy="Use the arrows or keyboard to move through sample projects. The layout stays useful without motion." /><div className="showcase-ring"><button className="ring-arrow" type="button" onClick={() => setRingIndex((value) => (value - 1 + projects.length) % projects.length)} aria-label="Previous project">←</button>{ring.map((project, index) => <Link className={`ring-card ring-${index}`} to={`/work/${project.slug}`} key={`${project.slug}-${index}`}><BrowserMockup label={project.title} accent={project.accent} /><strong>{project.title}</strong>{index === 1 && <span>View case study ↗</span>}</Link>)}<button className="ring-arrow" type="button" onClick={() => setRingIndex((value) => (value + 1) % projects.length)} aria-label="Next project">→</button></div></section>
  </>;
}
