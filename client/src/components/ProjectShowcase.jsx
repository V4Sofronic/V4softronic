import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectImage from './ProjectImage';

export default function ProjectShowcase({ projects }) {
  const sectionRef = useRef(null);
  const pointerStart = useRef(null);
  const swiped = useRef(false);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [slowDevice, setSlowDevice] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motionPreference.matches);
    updateMotion();
    motionPreference.addEventListener('change', updateMotion);
    setSlowDevice((navigator.deviceMemory || 4) <= 2);

    const node = sectionRef.current;
    if (!node) return () => motionPreference.removeEventListener('change', updateMotion);
    if (!('IntersectionObserver' in window)) {
      setActive(true);
      return () => motionPreference.removeEventListener('change', updateMotion);
    }

    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(node);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener('change', updateMotion);
    };
  }, []);

  if (!projects.length) return null;

  const move = (offset) => setIndex((current) => (current + offset + projects.length) % projects.length);
  const visible = [-1, 0, 1].map((offset) => projects[(index + offset + projects.length) % projects.length]);
  const fallback = reducedMotion || slowDevice || projects.length < 3;

  return <section
    className={`project-showcase ${fallback ? 'is-static' : 'is-3d'}`}
    aria-label="Project showcase"
    tabIndex={0}
    ref={sectionRef}
    onKeyDown={(event) => {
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
    {active ? <div className="showcase-stage">
      {visible.map((project, slot) => <article className={`showcase-card showcase-card-${slot}`} key={`${project.slug}-${slot}`} aria-current={slot === 1 ? 'true' : undefined}>
        <Link to={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}>
          <ProjectImage image={project.cover} sizes="(max-width: 720px) 80vw, 34vw" />
          <h3>{project.title}</h3>
        </Link>
        {slot === 1 && <Link className="button button-teal" to={`/work/${project.slug}`}>View case study <span aria-hidden="true">↗</span></Link>}
      </article>)}
    </div> : <div className="showcase-stage showcase-placeholder" aria-hidden="true" />}
  </section>;
}
