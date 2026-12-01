import React, { useState, useEffect } from 'react';
import ChipLogo from './ChipLogo';
import './Nav.css';

export default function Nav({ activeSection, isProjectView, onNavigateSection, onGoHome, viceMode, onToggleViceMode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 50;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Mobile tabs — About, Experience, Work, Skills, Contact */
  const mobileTabs = [
    {
      id: 'about', label: 'About', href: '#about', icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      )
    },
    {
      id: 'experience', label: 'Exp', href: '#experience', icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      )
    },
    {
      id: 'work', label: 'Work', href: '#work', icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      )
    },
    {
      id: 'skills', label: 'Skills', href: '#skills', icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="9" y1="1" x2="9" y2="4" />
          <line x1="15" y1="1" x2="15" y2="4" />
          <line x1="9" y1="20" x2="9" y2="23" />
          <line x1="15" y1="20" x2="15" y2="23" />
          <line x1="20" y1="9" x2="23" y2="9" />
          <line x1="20" y1="14" x2="23" y2="14" />
          <line x1="1" y1="9" x2="4" y2="9" />
          <line x1="1" y1="14" x2="4" y2="14" />
        </svg>
      )
    },
    {
      id: 'contact', label: 'Contact', href: '#contact', icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      )
    },
  ];

  /* Desktop nav — all sections */
  const desktopLinks = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, id) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <>
      {/* Top Header Bar — MMG logo + Surprise theme button */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a
            href="/"
            className="logo-chip"
            aria-label="Mohamed Mohamed Gaber Home"
            onClick={(e) => {
              e.preventDefault();
              if (onGoHome) {
                onGoHome();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                history.replaceState(null, '', '/');
              }
            }}
          >
            <ChipLogo />
          </a>

          {/* Desktop inline links */}
          <div className="nav-links-desktop">
            {desktopLinks.map(item => {
              const isActive = isProjectView ? item.id === 'work' : activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {!isProjectView && (
            <div className="nav-actions">
              <button
                type="button"
                className={`vice-mode-btn ${viceMode ? 'is-active' : ''}`}
                onClick={onToggleViceMode}
                aria-pressed={Boolean(viceMode)}
                aria-label={viceMode ? 'Return to default theme' : 'Activate surprise theme'}
                title={viceMode ? 'Return to default theme' : 'Click for a surprise'}
              >
                {viceMode ? (
                  <svg
                    className="vice-palm-icon"
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="15" cy="9" r="3" />
                    <path d="M12 9c0-2.76-2.46-5-5.5-5C4.29 4 2.4 5.18 1.5 7c2.3 0 4.2.9 5.5 2.5" />
                    <path d="M12 9c2.2-1.8 5.2-2.2 7.8-.7-1.6-1.9-4.1-3.3-6.8-3.3" />
                    <path d="M12 9c-.6 4.4-.2 8.2 1.2 12" />
                  </svg>
                ) : (
                  <svg
                    className="vice-palm-icon"
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9z" />
                  </svg>
                )}
                <span>{viceMode ? 'Default' : 'Surprise'}</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile bottom tab bar */}
      <div className="mobile-tab-bar" role="navigation" aria-label="Mobile navigation">
        {mobileTabs.map(item => {
          const isActive = isProjectView ? item.id === 'work' : activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`mob-tab ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="mob-tab-icon">{item.icon}</span>
              <span className="mob-tab-label">{item.label}</span>
            </a>
          );
        })}
      </div>
    </>
  );
}
