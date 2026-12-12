import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import { ButtonLink, PageIntro } from '../components/SiteShell';
import ProjectImage from '../components/ProjectImage';
import { projects } from '../data/projects';

function MarkdownContent({ children }) {
  return <div className="project-markdown"><ReactMarkdown>{children}</ReactMarkdown></div>;
}

function BeforeAfterSlider({ before, after, title }) {
  const [position, setPosition] = useState(50);
  return <section className="shell project-section" aria-labelledby="before-after-heading">
    <h2 id="before-after-heading">Before and after</h2>
    <div className="before-after project-before-after">
      <div className="ba-frame">
        <ProjectImage image={before} className="ba-image ba-image-before" sizes="(max-width: 720px) 100vw, 80vw" />
        <div className="ba-image-after" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <ProjectImage image={after} sizes="(max-width: 720px) 100vw, 80vw" />
        </div>
        <span className="ba-label ba-label-before">Before</span><span className="ba-label ba-label-after">After</span>
      </div>
      <label className="sr-only" htmlFor="project-before-after">Compare before and after for {title}</label>
      <input
        id="project-before-after"
        className="ba-range"
        type="range"
        min="0"
        max="100"
        value={position}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={position}
        aria-label={`Compare before and after for ${title}`}
        onChange={(event) => setPosition(Number(event.target.value))}
      />
    </div>
  </section>;
}

function Results({ results }) {
  const verified = results.filter((result) => result.verified);
  if (!verified.length) return null;
  return <section className="shell project-section project-results" aria-labelledby="project-results-heading">
    <h2 id="project-results-heading">Verified results</h2>
    <div className="result-cards">{verified.map((result) => <div key={`${result.value}-${result.label}`}>
      <strong>{result.value}</strong><small>{result.label}</small>
    </div>)}</div>
  </section>;
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <PageIntro eyebrow="404 · Case study" title="That project is not in the archive." copy="This case study is unavailable or has not been published." actions={<ButtonLink to="/work">Back to work <span aria-hidden="true">↗</span></ButtonLink>} />;

  const verified = project.results.filter((result) => result.verified);
  const publishedProjects = projects.filter((item) => item.status === 'published');
  const publishedIndex = publishedProjects.findIndex((item) => item.slug === slug);
  const nextProject = publishedIndex >= 0 && publishedProjects.length > 1
    ? publishedProjects[(publishedIndex + 1) % publishedProjects.length]
    : null;
  const displayDate = project.date
    ? new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${project.date}-01T00:00:00Z`))
    : null;

  return <>
    <nav className="shell project-breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/work">Work</Link><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span>
    </nav>
    <PageIntro
      eyebrow={`${project.client} · ${project.categories.join(' · ')}`}
      title={<>{project.title}<em> — in context.</em></>}
      copy={project.shortDescription}
      actions={project.liveUrl
        ? <><ButtonLink to="/contact">Start a project <span aria-hidden="true">↗</span></ButtonLink><ButtonLink to={project.liveUrl} external variant="ghost">Visit live site <span aria-hidden="true">↗</span></ButtonLink></>
        : <ButtonLink to="/contact">Start a project <span aria-hidden="true">↗</span></ButtonLink>}
    />
    <section className="shell case-hero-image" aria-label={`${project.title} project cover`}>
      <ProjectImage image={project.cover} priority sizes="100vw" />
      {(displayDate || project.caseStudy.duration) && <div className="case-project-meta">{displayDate && <span>{displayDate}</span>}{project.caseStudy.duration && <span>{project.caseStudy.duration}</span>}</div>}
    </section>
    <section className="shell project-section" aria-labelledby="problem-heading">
      <p className="eyebrow">01 · The challenge</p><h2 id="problem-heading">Problem</h2><MarkdownContent>{project.caseStudy.problem}</MarkdownContent>
    </section>
    <section className="shell project-section" aria-labelledby="solution-heading">
      <p className="eyebrow">02 · The work</p><h2 id="solution-heading">Solution</h2><MarkdownContent>{project.caseStudy.solution}</MarkdownContent>
      <p className="eyebrow project-services-label">Services delivered</p>
      <div className="stack-row stack-row-large">{project.caseStudy.services.map((service) => <span key={service}>{service}</span>)}</div>
    </section>
    {verified.length > 0 && <>
      <section className="shell project-section" aria-labelledby="result-heading">
        <p className="eyebrow">03 · The outcome</p><h2 id="result-heading">Result</h2><MarkdownContent>{project.caseStudy.result}</MarkdownContent>
      </section>
      <Results results={project.results} />
    </>}
    {project.beforeImage && project.afterImage && <BeforeAfterSlider before={project.beforeImage} after={project.afterImage} title={project.title} />}
    {project.stack.length > 0 && <section className="shell project-section" aria-labelledby="stack-heading">
      <p className="eyebrow">The toolkit</p><h2 id="stack-heading">Stack used</h2>
      <div className="stack-row stack-row-large">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div>
    </section>}
    {project.testimonial?.permissionGranted && <section className="shell project-section project-testimonial" aria-label="Client testimonial">
      <p className="eyebrow">Client perspective</p>
      <blockquote><p>“{project.testimonial.quote}”</p><footer>{project.testimonial.name} · {project.testimonial.role}</footer></blockquote>
    </section>}
    {project.gallery.length > 0 && <section className="shell project-section" aria-labelledby="gallery-heading">
      <p className="eyebrow">More from the project</p><h2 id="gallery-heading">Gallery</h2>
      <div className="project-gallery">{project.gallery.map((image) => <ProjectImage key={image.path} image={image} sizes="(max-width: 720px) 100vw, 50vw" />)}</div>
    </section>}
    {nextProject && <section className="shell project-section next-project-section">
      <p className="eyebrow">Next project</p><Link className="next-project-link" to={`/work/${nextProject.slug}`}><span>{nextProject.title}</span><span aria-hidden="true">↗</span></Link>
    </section>}
    <section className="shell section-pad"><div className="cta-band">
      <div><p className="eyebrow">Have a project in mind?</p><h2>Let’s make your next step useful.</h2><p>Tell us what needs to work better. We’ll reply with a clear next step.</p></div>
      <ButtonLink to="/contact" variant="light">Start a project <span aria-hidden="true">↗</span></ButtonLink>
    </div></section>
  </>;
}
