import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import ProjectImage from './ProjectImage';

function CasePreviewMedia({ project }) {
  const [position, setPosition] = useState(50);

  if (!project.beforeImage || !project.afterImage) {
    return <div className="case-preview-media">
      <ProjectImage image={project.cover} sizes="(max-width: 720px) 100vw, 55vw" />
      <span className="case-preview-caption">Project screen</span>
    </div>;
  }

  return <div className="case-preview-media">
    <div className="case-preview-comparison">
      <ProjectImage image={project.beforeImage} sizes="(max-width: 720px) 100vw, 55vw" />
      <div className="case-preview-after" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <ProjectImage image={project.afterImage} sizes="(max-width: 720px) 100vw, 55vw" />
      </div>
      <span className="case-preview-label case-preview-label-before">Before</span>
      <span className="case-preview-label case-preview-label-after">After</span>
    </div>
    <label className="sr-only" htmlFor={`showcase-compare-${project.slug}`}>Compare before and after for {project.title}</label>
    <input
      id={`showcase-compare-${project.slug}`}
      className="case-preview-range"
      type="range"
      min="0"
      max="100"
      value={position}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={position}
      onChange={(event) => setPosition(Number(event.target.value))}
    />
  </div>;
}

export default function ProjectShowcase({ projects }) {
  const pointerStart = useRef(null);
  const swiped = useRef(false);
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState('problem');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [slowDevice, setSlowDevice] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motionPreference.matches);
    updateMotion();
    motionPreference.addEventListener('change', updateMotion);
    setSlowDevice((navigator.deviceMemory || 4) <= 2);
    return () => {
      motionPreference.removeEventListener('change', updateMotion);
    };
  }, []);

  if (!projects.length) return null;

  const move = (offset) => {
    setIndex((current) => (current + offset + projects.length) % projects.length);
    setTab('problem');
  };
  const visible = [-1, 0, 1].map((offset) => projects[(index + offset + projects.length) % projects.length]);
  const project = projects[index];
  const nextProject = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const verifiedResults = project.results.filter((result) => result.verified);
  const tabs = [
    { id: 'problem', label: 'Problem', content: project.caseStudy.problem },
    { id: 'solution', label: 'Solution', content: project.caseStudy.solution },
    ...(verifiedResults.length ? [{ id: 'result', label: 'Result', content: project.caseStudy.result }] : [])
  ];
  const selectedTab = tabs.find((item) => item.id === tab) || tabs[0];
  const fallback = reducedMotion || slowDevice || projects.length < 3;

  return <>
    <section
      className={`project-showcase ${fallback ? 'is-static' : 'is-3d'}`}
      aria-label="Project showcase"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget && event.target.closest('button, input, a')) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || event.target.closest('button')) return;
        pointerStart.current = event.clientX;
        swiped.current = false;
      }}
      onPointerUp={(event) => {
        if (pointerStart.current === null) return;
        const distance = event.clientX - pointerStart.current;
        pointerStart.current = null;
        if (Math.abs(distance) > 40) {
          swiped.current = true;
          move(distance > 0 ? -1 : 1);
          window.setTimeout(() => { swiped.current = false; }, 0);
        }
      }}
      onPointerCancel={() => { pointerStart.current = null; swiped.current = false; }}
      onClickCapture={(event) => {
        if (!swiped.current) return;
        event.preventDefault();
        event.stopPropagation();
        swiped.current = false;
      }}
    >
      <div className="showcase-controls">
        <button className="ring-arrow" type="button" onClick={() => move(-1)} aria-label="Previous project">←</button>
        <button className="ring-arrow" type="button" onClick={() => move(1)} aria-label="Next project">→</button>
      </div>
      <div className="showcase-stage">
        {visible.map((item, slot) => <article className={`showcase-card showcase-card-${slot}`} key={`${item.slug}-${slot}`} aria-current={slot === 1 ? 'true' : undefined}>
          <Link className="showcase-card-screen" to={`/work/${item.slug}`} aria-label={`View ${item.title} case study`}>
            <ProjectImage image={item.cover} sizes="(max-width: 720px) 80vw, 34vw" />
          </Link>
          <div className="showcase-card-content">
            <div className="work-card-categories">{item.categories.map((category) => <span key={category}>{category}</span>)}</div>
            <h3>{item.title}</h3>
            {slot === 1 && <p>{item.shortDescription}</p>}
          </div>
          {slot === 1 && <Link className="button button-teal" to={`/work/${item.slug}`}>View case study <span aria-hidden="true">↗</span></Link>}
        </article>)}
      </div>
    </section>

    <section className="case-preview-section" aria-labelledby="case-preview-heading">
      <div className="case-preview-panel">
        <div className="case-preview-story">
          <h2 id="case-preview-heading">Inside a case study</h2>
          <p className="case-preview-project-title">{project.title}</p>
          <div className="case-preview-tabs" role="group" aria-label="Case study summary">
            {tabs.map((item) => <button
              type="button"
              className={tab === item.id ? 'is-active' : ''}
              aria-pressed={tab === item.id}
              key={item.id}
              onClick={() => setTab(item.id)}
            >{item.label}</button>)}
          </div>
          <div className="case-preview-copy" aria-live="polite">
            <ReactMarkdown>{selectedTab.content}</ReactMarkdown>
          </div>
          {verifiedResults.length > 0 && <div className="case-preview-results">
            {verifiedResults.map((result) => <div key={`${result.value}-${result.label}`}><strong>{result.value}</strong><small>{result.label}</small></div>)}
          </div>}
        </div>
        <CasePreviewMedia key={project.slug} project={project} />
      </div>

      <div className="showcase-detail-cards">
        <article>
          <p className="eyebrow">Stack used</p>
          <p>{project.stack.length ? project.stack.join(' · ') : 'Not specified in this project brief.'}</p>
        </article>
        <article>
          <p className="eyebrow">Client voice</p>
          {project.testimonial?.permissionGranted
            ? <blockquote><p>“{project.testimonial.quote}”</p><footer>{project.testimonial.name} · {project.testimonial.role}</footer></blockquote>
            : <p>No approved quote provided for display.</p>}
        </article>
        {nextProject && <article className="showcase-next-project">
          <p className="eyebrow">Next project</p>
          <Link to={`/work/${nextProject.slug}`}>{nextProject.title}</Link>
          <button type="button" className="button button-teal" onClick={() => move(1)} aria-label={`Show next project: ${nextProject.title}`}>Next <span aria-hidden="true">↗</span></button>
        </article>}
      </div>
    </section>
  </>;
}
