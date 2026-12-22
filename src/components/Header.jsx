import { useEffect, useRef, useState } from 'react';
import '../styles/chrome.css';
const logo = '/quetax-mark-200.png';

const links = [
  ['approach', 'Approach'],
  ['services', 'Model services'],
  ['catalogue', 'AI catalogue'],
  ['delivery', 'Engineering'],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const [active, setActive] = useState('');

  // Tighten the bar and deepen its shadow once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link of the section that is on screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`float-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="float-bar">
        <a className="float-brand" href="#top" aria-label="QUETAX home" onClick={close}>
          <img src={logo} width="44" height="44" alt="QUETAX" />
        </a>

        <nav className="float-links" aria-label="Page">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>

        <a className="float-cta" href="#brief">
          <span>Start Your AI Project</span>
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>

        <button
          ref={menuButton} type="button" className="float-toggle" aria-expanded={open} aria-controls="float-menu"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>

      <nav id="float-menu" className="float-menu" aria-label="Mobile" hidden={!open}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={close}>{label}</a>)}
        <a className="float-cta" href="#brief" onClick={close}><span>Start Your AI Project</span></a>
      </nav>
    </header>
  );
}

