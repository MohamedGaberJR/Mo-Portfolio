import React, { useEffect, useRef } from 'react';
import { Mail, Phone, Terminal, ArrowUp, ArrowUpRight } from 'lucide-react';
import { smoothScrollTo } from '../utils/smoothScroll';
import ScrollReveal from './ScrollReveal';
import './Contact.css';

const CONTACT_BOXES = [
  {
    id: 'email',
    tag: 'EMAIL',
    value: 'mohammadgaber06@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=mohammadgaber06@gmail.com',
    external: true,
    icon: <Mail size={16} />,
  },
  {
    id: 'phone',
    tag: 'PHONE',
    value: '+20 109 419 3045',
    href: 'tel:+201094193045',
    icon: <Phone size={16} />,
  },
  {
    id: 'linkedin',
    tag: 'LINKEDIN',
    value: 'linkedin.com/in/mohamedmogaber',
    href: 'https://www.linkedin.com/in/mohamedmogaber',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: 'github',
    tag: 'GITHUB',
    value: 'github.com/MohamedGaberJR',
    href: 'https://www.github.com/MohamedGaberJR',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
];

export default function Contact() {
  const currentYear = new Date().getFullYear();
  const cancelScrollRef = useRef(() => {});

  useEffect(() => {
    return () => {
      cancelScrollRef.current();
    };
  }, []);

  const handleBackToTop = (e) => {
    e.preventDefault();
    cancelScrollRef.current();
    cancelScrollRef.current = smoothScrollTo(0, 1650);
  };

  return (
    <footer id="contact" className="contact-section">
      <div className="container contact-container">
        <ScrollReveal className="contact-panel">
          <span className="eyebrow">05 // SHUTDOWN TERMINAL</span>
          <h2 className="section-title contact-title">Thanks for Visiting</h2>
          <p className="contact-intro">
            I&apos;m genuinely glad you explored my whole portfolio. Open to{' '}
            <span className="contact-role-accent">Full-Stack Developer</span>,{' '}
            <span className="contact-role-accent">UI/UX Designer</span>, and freelance opportunities — let&apos;s connect.
          </p>

          <div className="contact-links-grid">
            {CONTACT_BOXES.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="contact-link-card"
              >
                <div className="contact-card-top">
                  <div className="contact-card-bar-left">
                    <span className="contact-icon-wrap">{item.icon}</span>
                    <span className="contact-label">{item.tag}</span>
                  </div>
                  <ArrowUpRight size={13} className="contact-card-arrow" />
                </div>

                <div className="contact-card-body">
                  <span className="contact-prompt" aria-hidden="true">&gt;</span>
                  <span className="contact-value" title={item.value}>{item.value}</span>
                </div>
              </a>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="footer-terminal terminal-panel">
            <div className="terminal-panel-header footer-terminal-header">
              <div className="footer-terminal-title">
                <Terminal size={12} className="terminal-icon" />
                <span>syslog.shutdown</span>
              </div>
              <span className="footer-terminal-status">
                <span className="status-dot" aria-hidden="true"></span>
                <span>READY</span>
              </span>
            </div>
            <div className="terminal-panel-body">
              <div className="terminal-log-row">&gt; connection_close --visitor-session</div>
              <div className="terminal-log-row">&gt; saving state... OK</div>
              <div className="terminal-log-row">&gt; thank you for viewing my whole website.</div>
              <div className="terminal-log-row-prompt">&gt; <span className="cursor-blink">_</span></div>
            </div>
          </div>
        </ScrollReveal>

        <div className="footer-meta">
          <div className="meta-left">
            <span>© {currentYear} MOHAMED MOHAMED GABER. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="meta-right">
            <a
              href="#hero"
              className="back-to-top-btn"
              aria-label="Scroll smoothly to top of page"
              onClick={handleBackToTop}
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={12} />
            </a>
          </div>
        </div>

        <div className="trace-anchor" data-id="contact" id="anchor-contact"></div>
      </div>
    </footer>
  );
}
