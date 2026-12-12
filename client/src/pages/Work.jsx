import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageIntro, SectionHeading } from '../components/SiteShell';
import ProjectImage from '../components/ProjectImage';
import ProjectPreview from '../components/ProjectPreview';
import ProjectShowcase from '../components/ProjectShowcase';
import { projectCategories, projects } from '../data/projects';

const categorySlug = (category) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const categoryFromSlug = (slug) => projectCategories.find((category) => categorySlug(category) === slug) || 'All';
const verifiedResults = (project) => project.results.filter((result) => result.verified);
const impactText = (project) => {
  const result = verifiedResults(project)[0];
  return result ? project.impactLabel || `${result.value} ${result.label}` : null;
};

function WorkCard({ project, featured }) {
  const [previewActive, setPreviewActive] = useState(false);
  return <Link
    className={`work-card tilt-card ${featured ? 'work-card-featured' : ''}`}
    to={`/work/${project.slug}`}
    onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPreviewActive(true); }}
    onPointerLeave={() => setPreviewActive(false)}
    onFocus={() => setPreviewActive(true)}
    onBlur={() => setPreviewActive(false)}
  >
    <div className="work-card-cover">
      <ProjectImage image={project.cover} sizes={featured ? '(max-width: 720px) 100vw, 60vw' : '(max-width: 720px) 100vw, 33vw'} />
      <ProjectPreview project={project} active={previewActive} />
    </div>
    <div className="work-card-body">
      <div className="work-card-heading"><h2>{project.title}</h2><p>{project.shortDescription}</p></div>
      <div className="work-card-categories">{project.categories.map((category) => <span key={category}>{category}</span>)}</div>
      {impactText(project) && <span className="result-tag">{impactText(project)}</span>}
      {project.stack.length > 0 && <div className="stack-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>}
      {featured && <span className="button button-teal card-button">View case study <span aria-hidden="true">↗</span></span>}
    </div>
  </Link>;
}

export default function Work() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const category = categoryParam ? categoryFromSlug(categoryParam) : 'All';
  const sort = searchParams.get('sort') === 'impact' ? 'impact' : 'newest';

  useEffect(() => {
    const invalidCategory = categoryParam && category === 'All';
    const invalidSort = searchParams.has('sort') && !['newest', 'impact'].includes(searchParams.get('sort'));
    if (!invalidCategory && !invalidSort) return;
    const next = new URLSearchParams(searchParams);
    if (invalidCategory) next.delete('category');
    if (invalidSort) next.delete('sort');
    setSearchParams(next, { replace: true });
  }, [category, categoryParam, searchParams, setSearchParams]);

  const filtered = useMemo(() => {
    const matches = projects.filter((project) => category === 'All' || project.categories.includes(category));
    return matches.sort((left, right) => {
      if (sort === 'impact') {
        const scoreDifference = (right.impactScore ?? -1) - (left.impactScore ?? -1);
        if (scoreDifference) return scoreDifference;
      }
      return (right.date || '').localeCompare(left.date || '') || left.title.localeCompare(right.title);
    });
  }, [category, sort]);
  const featuredProject = filtered.find((project) => project.featured);
  const cards = featuredProject ? [featuredProject, ...filtered.filter((project) => project !== featuredProject)] : filtered;

  const updateQuery = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams);
    if (value === defaultValue) next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  };

  return <div className="work-page">
    <PageIntro eyebrow="Selected work" title="Work we are proud to put our name on." copy="Browse published projects by discipline, and explore the thinking behind each one." />
    <section className="shell work-controls" aria-label="Project filters and sorting">
      <div className="pill-row" aria-label="Filter projects by category">
        {projectCategories.map((item) => <button key={item} type="button" className={`pill ${category === item ? 'active' : ''}`} aria-pressed={category === item} onClick={() => updateQuery('category', item === 'All' ? '' : categorySlug(item), '')}>{item}</button>)}
      </div>
      <label className="sort-control">Sort
        <select value={sort} onChange={(event) => updateQuery('sort', event.target.value, 'newest')}>
          <option value="newest">Newest</option><option value="impact">Most impact</option>
        </select>
      </label>
    </section>
    <section className="shell work-grid-section" aria-label="Project results">
      <p className="sr-only" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} found</p>
      {cards.length
        ? <div className={`work-grid${featuredProject && cards.length === 4 ? ' work-grid-four' : ''}`}>{cards.map((project) => <WorkCard key={project.slug} project={project} featured={project === featuredProject} />)}</div>
        : <div className="project-empty-state" role="status"><h2>No projects in this category yet.</h2><p>Choose another category to browse published work.</p></div>}
    </section>
    {projects.length > 0 && <section className="shell section-pad ring-section">
      <SectionHeading title="3D project showcase" copy="Drag or use arrows to spin through projects." />
      <ProjectShowcase projects={projects} />
    </section>}
  </div>;
}
