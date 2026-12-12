import ProjectImage from './ProjectImage';

export default function ProjectPreview({ project, active }) {
  if (!active) return null;
  const preview = project.previewImage;
  return <>
    {preview
      ? <div className="project-preview-layer" aria-hidden="true"><ProjectImage image={preview} className="project-preview-image" /></div>
      : project.previewUrl && <iframe
          className="project-preview-frame"
          src={project.previewUrl}
          title={`Preview of ${project.title}`}
          loading="lazy"
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          aria-hidden="true"
          tabIndex={-1}
        />}
  </>;
}
