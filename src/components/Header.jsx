import { useEffect, useId, useRef, useState } from 'react';
import { COMPANY_INFO } from '../data/agencyData';
import { useHeaderCompactFallback } from '../hooks/useScrollEffects';
import MarqueeBand from './MarqueeBand';

const NAV_LINKS = [
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#formats', label: 'ATL • BTL • OOH' },
  { href: '#projects', label: 'Project Photos' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#process', label: 'Process' },
];

export function ViralVibesLogo({ size = 80 }) {
  return (
    <img
      src="/project/logo.jpg"
      alt="Viral Vibes"
      className="brand-logo-img"
      width={size}
      height={size}
      onError={(e) => {
        if (!e.currentTarget.dataset.retried) {
          e.currentTarget.dataset.retried = 'true';
          e.currentTarget.src = '/projects/logo.png';
        }
      }}
    />
  );
}

export default function Header() {
  const isCompact = useHeaderCompactFallback();
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileMenuId = useId();
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header${isCompact ? ' is-compact' : ''}`} id="site-header">
      <MarqueeBand />
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Viral Vibes home">
          <ViralVibesLogo size={80} />
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a href={COMPANY_INFO.phoneHref} className="header-phone">
            {COMPANY_INFO.phone}
          </a>
          <a href="#contact" className="btn btn-primary btn-sm">
            Get Quote
          </a>
          <button
            ref={toggleBtnRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls={mobileMenuId}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-bar" />
            <span className="menu-bar" />
          </button>
        </div>
      </div>

      <div className="mobile-menu" id={mobileMenuId} hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={COMPANY_INFO.phoneHref} onClick={() => setMenuOpen(false)}>
                Call {COMPANY_INFO.phone}
              </a>
            </li>
            <li>
              <a href="#contact" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                Let&apos;s Go Viral
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
