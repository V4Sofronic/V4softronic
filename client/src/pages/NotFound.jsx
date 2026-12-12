import { Link } from 'react-router-dom';
import { PageIntro } from '../components/SiteShell';

export default function NotFound() {
  return <PageIntro eyebrow="404 · Not found" title={<>This page took a <em>different route.</em></>} copy="The link may be old or the page may not exist yet. The useful next step is still close by." actions={<Link className="button button-primary" to="/">Back home ↗</Link>} />;
}
