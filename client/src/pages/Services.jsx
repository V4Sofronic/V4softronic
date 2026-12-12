import { Link } from 'react-router-dom';
import { ButtonLink, PageIntro, SectionHeading } from '../components/SiteShell';

const services = [
  ['01', 'UI/UX design', 'Research-led interfaces that turn visitors into customers.', ['Discovery interviews', 'Information architecture', 'Responsive interface system']],
  ['02', 'Custom web development', 'Fast, accessible builds with clean, maintainable code.', ['React and Node builds', 'CMS/API integrations', 'Performance-minded delivery']],
  ['03', 'E-commerce', 'Storefronts tuned for speed, trust and checkout conversion.', ['Product hierarchy', 'Checkout and analytics handoff', 'Content operations']],
  ['04', 'Brand systems', 'Logos, type and design tokens that stay consistent everywhere.', ['Visual direction', 'Type and colour system', 'Reusable components']],
  ['05', 'Conversion strategy', 'Funnels, copy and testing plans tied to business goals.', ['Offer and message review', 'Landing-page direction', 'Measurement plan']],
  ['06', 'Launch & support', 'QA, monitoring, updates and a team on call after go-live.', ['Cross-device QA', 'Documentation and handover', 'Retainers and improvements']]
];

export default function Services() {
  return <><PageIntro eyebrow="Services" title={<>Everything needed to make a website <em>useful.</em></>} copy="We bring strategy, design and engineering into one accountable workflow so the site feels coherent before it reaches production." actions={<ButtonLink to="/contact">Start with a clear brief <span>↗</span></ButtonLink>} /><section className="shell section-pad"><SectionHeading eyebrow="Six disciplines" title="Bring us the hard part." copy="Choose a focused engagement or let us connect the pieces." /><div className="service-list">{services.map(([number, title, copy, bullets]) => <article className="service-row" key={title}><span className="service-number">{number}</span><div><h2>{title}</h2><p className="lede">{copy}</p></div><ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><Link className="row-arrow" to="/contact" aria-label={`Discuss ${title}`}>↗</Link></article>)}</div></section><section className="shell section-pad"><div className="cta-band"><div><p className="eyebrow">Not sure where to start?</p><h2>Bring the messy version.</h2><p>We will help turn the question into a useful next step.</p></div><ButtonLink to="/contact" variant="light">Talk to us <span>↗</span></ButtonLink></div></section></>;
}
