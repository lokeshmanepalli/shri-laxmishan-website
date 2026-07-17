import { useState } from 'react';

const NAV_LINKS = [
  { label: 'About',        href: '#about' },
  { label: 'Research',     href: '#research' },
  { label: 'Services',     href: '#services' },
  { label: 'Recognitions', href: '#recognitions' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className="navbar">
      {/* Top bar */}
      <div className="navbar-topbar">
        <div className="navbar-topbar-inner">
          <span className="navbar-topbar-left">
            UDYAM-TN-07-0145149 &nbsp;·&nbsp; GST: 33ETLPS8351C1ZG &nbsp;·&nbsp; Est. 2026
          </span>
          <div className="navbar-topbar-right">
            <a href="tel:+919865258522">📞 +91 98652 58522</a>
            <a href="mailto:s.shanmugam1982@gmail.com">✉ s.shanmugam1982@gmail.com</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="navbar-main">
        <div className="navbar-inner">
          <div className="navbar-logo" onClick={(e) => scrollTo(e, '#home')}>
            <img src="/images/logo.png" alt="Shri Laxmishan Logo" className="navbar-logo-img" />
            <div className="navbar-logo-text">
              <span className="navbar-logo-main">Shri Laxmishan Research Infotech</span>
              <span className="navbar-logo-sub">Research · Innovation · Coimbatore</span>
            </div>
          </div>

          <ul className="navbar-links">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={(e) => scrollTo(e, href)}>{label}</a>
              </li>
            ))}
            <li>
              <a href="#contact" className="navbar-cta" onClick={(e) => scrollTo(e, '#contact')}>
                Contact Us
              </a>
            </li>
          </ul>

          <button
            className="navbar-hamburger"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(p => !p)}
          >
            <span style={{ transform: menuOpen ? 'rotate(45deg) translate(4px,7px)' : 'none', transition: '0.3s' }} />
            <span style={{ opacity: menuOpen ? 0 : 1, transition: '0.3s' }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(4px,-7px)' : 'none', transition: '0.3s' }} />
          </button>
        </div>
      </div>

      <div className={`navbar-mobile${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={href} href={href} onClick={(e) => scrollTo(e, href)}>{label}</a>
        ))}
        <a href="#contact" onClick={(e) => scrollTo(e, '#contact')} style={{ color: 'var(--color-gold)' }}>
          Contact Us
        </a>
      </div>
    </nav>
  );
}
