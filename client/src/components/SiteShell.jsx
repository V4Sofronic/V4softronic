import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { siteConfig, whatsappUrl } from '../lib/site';
import { useSound } from './SoundContext';

const navItems = [
  ['/', 'Home'], ['/work', 'Work'], ['/services', 'Services'], ['/process', 'Process'], ['/blog', 'Blog'], ['/domains', 'Domains'], ['/about', 'About'], ['/contact', 'Contact']
];

export function LogoMark() {
  return <Link className="logo-mark" to="/" aria-label="V4 Softronic home"><span className="logo-placeholder">V4</span><span>Softronic</span></Link>;
}

export function SiteShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { enabled, setEnabled, playSound } = useSound();
  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return <div className="site-shell">
    <header className="site-header">
      <div className="shell header-inner">
        <LogoMark />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => { setMenuOpen((value) => !value); playSound('menu'); }}><span></span><span></span><span></span><span className="sr-only">Menu</span></button>
        <nav id="main-nav" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([path, label]) => <NavLink key={path} to={path} className={isActive(path) ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <button className={`icon-button sound-button ${enabled ? 'is-on' : ''}`} type="button" aria-label={enabled ? 'Turn sound off' : 'Turn sound on'} onClick={() => { setEnabled((value) => !value); if (!enabled) window.setTimeout(() => playSound('click'), 0); }}>{enabled ? '◖' : '◌'}</button>
          <Link className="button button-primary button-small" to="/contact">Start a project <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </header>
    <main>{children}</main>
    <SiteFooter />
    <a className="whatsapp-fab" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat with V4 Softronic on WhatsApp"><span>WA</span><span className="whatsapp-label">Talk to us</span></a>
  </div>;
}

export function SiteFooter() {
  const { playSound } = useSound();
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div><LogoMark /><p className="muted footer-copy">Design, engineering and digital strategy for growing brands.</p></div>
      <div><p className="eyebrow">Explore</p><div className="footer-links"><Link to="/work">Work</Link><Link to="/services">Services</Link><Link to="/process">Process</Link><Link to="/blog">Blog</Link></div></div>
      <div><p className="eyebrow">Need a clear first step?</p><Link className="footer-cta" to="/contact" onClick={() => playSound('click')}>Start a conversation <span>↗</span></Link><a className="footer-whatsapp" href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} V4 Softronic</span><span>Built for trust, not noise.</span></div>
  </footer>;
}

export function PageIntro({ eyebrow, title, copy, actions, note }) {
  return <section className="shell page-intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{copy && <p className="lede">{copy}</p>}{actions && <div className="intro-actions">{actions}</div>}</div>{note && <div className="intro-note">{note}</div>}</section>;
}

export function SectionHeading({ eyebrow, title, copy, link }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{copy && <p className="muted section-copy">{copy}</p>}{link}</div>;
}

export function ButtonLink({ to, children, variant = 'primary', onClick, external = false }) {
  const className = `button button-${variant}`;
  if (external) return <a className={className} href={to} target="_blank" rel="noreferrer" onClick={onClick}>{children}</a>;
  return <Link className={className} to={to} onClick={onClick}>{children}</Link>;
}

export function Pill({ children, active = false, onClick, type = 'button' }) {
  return <button type={type} className={`pill ${active ? 'active' : ''}`} onClick={onClick}>{children}</button>;
}

export function StatusChip({ open = true, detail }) {
  return <div className={`status-chip ${open ? 'open' : 'closed'}`}><span className="status-dot"></span><span><strong>{open ? 'Open now' : 'Closed'}</strong>{detail && <small>{detail}</small>}</span></div>;
}

export function BrowserMockup({ label = 'A clear digital experience', accent = 'teal', className = '' }) {
  return <div className={`browser-mockup accent-${accent} ${className}`} aria-hidden="true"><div className="browser-bar"><i></i><i></i><i></i><span>{label}</span></div><div className="browser-screen"><div className="screen-hero"></div><div className="screen-copy"><span></span><span></span><span></span></div><div className="screen-footer"><b></b><b></b><b></b></div></div></div>;
}

export function LogoPlate() {
  return <div className="logo-scene" aria-label="Abstract V4 Softronic logo placeholder visual"><div className="logo-plate"><span className="plate-v">V4</span><span className="plate-word">Softronic</span></div><span className="scene-shape shape-one"></span><span className="scene-shape shape-two"></span><span className="scene-badge">CSS 3D scene</span></div>;
}

export function SoundSettings() {
  const { enabled, setEnabled, volume, setVolume, pack, setPack, reduceMotion, setReduceMotion, playSound } = useSound();
  const cards = [['click', 'Click a button', 'Soft wooden tap'], ['menu', 'Open or close the menu', 'Light airy swish'], ['filter', 'Turn a filter on', 'Smooth pebble click'], ['success', 'Send the form successfully', 'Gentle two-note chime'], ['error', 'Form error', 'Low, muted tone'], ['hover', 'Hover on cards', 'Silent (sound only on click)']];
  return <section className="sound-settings panel" id="sound-settings"><div className="sound-heading"><div><p className="eyebrow">Sound and experience settings</p><h2>Quiet by default.</h2><p className="muted">Very short, soft sounds. No music. The visitor decides.</p></div><label className="volume-control">Volume <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Sound volume" /></label></div><div className="settings-row"><div className="pill-row">{Object.keys({ Calm: 1, Glass: 1, Minimal: 1 }).map((name) => <Pill key={name} active={pack === name} onClick={() => { setPack(name); playSound('click'); }}>{name}</Pill>)}<Pill active={reduceMotion} onClick={() => setReduceMotion((value) => !value)}>Reduce motion</Pill></div><button className={`switch ${enabled ? 'on' : ''}`} type="button" aria-pressed={enabled} onClick={() => setEnabled((value) => !value)}><span></span>{enabled ? 'Sound on' : 'Sound off'}</button></div><div className="sound-grid">{cards.map(([type, title, copy]) => <button className="sound-card" key={title} type="button" onClick={() => type !== 'hover' && playSound(type)}><span className="sound-wave">∿</span><span><strong>{title}</strong><small>{copy}</small></span></button>)}</div></section>;
}
