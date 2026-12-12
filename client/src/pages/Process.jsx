import { Link } from 'react-router-dom';
import { ButtonLink, PageIntro, SectionHeading } from '../components/SiteShell';

const steps = [
  ['01', 'Discovery', 'We learn your market, users and goals, then agree on measurable outcomes.', 'A good project starts with a shared definition of useful.'],
  ['02', 'Flows', 'User journeys and site maps remove friction before any pixel is drawn.', 'We make the decisions visible before making them expensive.'],
  ['03', 'Wireframes', 'Low-fidelity layouts settle structure and content hierarchy fast.', 'Simple shapes help the right question arrive early.'],
  ['04', 'Mockups', 'High-fidelity designs bring your brand into the system and make review concrete.', 'You see the experience in context, not as disconnected screens.'],
  ['05', 'Prototyping', 'Clickable prototypes and a coded build let you test on real devices.', 'The first real test is the moment a person tries to use it.'],
  ['06', 'Launch', 'QA, performance checks, deployment and handover leave you with a site you can own.', 'The relationship gets more useful after go-live, not less.']
];

export default function Process() {
  return <><PageIntro eyebrow="Process" title={<>Six steps. <em>No surprises.</em></>} copy="Clear decisions, thoughtful craft and measurable outcomes at every stage. We keep the work visible so you know what happens next." actions={<ButtonLink to="/contact">Start a conversation <span>↗</span></ButtonLink>} /><section className="shell section-pad"><div className="process-timeline">{steps.map(([number, title, copy, note]) => <article className="timeline-row" key={number}><div className="timeline-marker">{number}</div><div><p className="eyebrow">Step {number}</p><h2>{title}</h2><p className="lede">{copy}</p></div><p className="timeline-note">{note}</p></article>)}</div></section><section className="shell section-pad"><SectionHeading eyebrow="Our working principles" title="Calm is a quality signal." /><div className="principles-grid"><article><span>01</span><h3>Make the decision visible</h3><p>Short written notes, shared references and a clear next step reduce the cost of uncertainty.</p></article><article><span>02</span><h3>Test the useful thing first</h3><p>We prioritise the journey that matters most to your customer before polishing the edges.</p></article><article><span>03</span><h3>Leave a better handoff</h3><p>Documentation, ownership and maintainable components are part of the work, not a bonus.</p></article></div></section><section className="shell section-pad"><div className="outline-band"><div><p className="eyebrow">A first call should make things clearer.</p><h2>Bring the question, not the perfect brief.</h2></div><Link className="button button-primary" to="/contact">Book a free 20-minute call <span>↗</span></Link></div></section></>;
}
