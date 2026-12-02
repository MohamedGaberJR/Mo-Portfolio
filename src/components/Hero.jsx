import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowDown } from 'lucide-react';
import { smoothScrollTo } from '../utils/smoothScroll';
import './Hero.css';

export default function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const avatarRef = useRef(null);
  const cancelSlideRef = useRef(() => {});

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    return () => cancelSlideRef.current();
  }, []);

  const handleSlowSlideTo = (e, sectionId, duration = 1400) => {
    e.preventDefault();
    cancelSlideRef.current();
    cancelSlideRef.current = smoothScrollTo(sectionId, duration);
  };

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || window.innerWidth < 768) return;
    const el = avatarRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const normX = x / (rect.width / 2);
    const normY = y / (rect.height / 2);
    const tiltX = -normY * 8;
    const tiltY = normX * 8;
    const glowX = 50 + normX * 35;
    const glowY = 50 + normY * 35;

    el.style.setProperty('--tilt-x', `${tiltX}deg`);
    el.style.setProperty('--tilt-y', `${tiltY}deg`);
    el.style.setProperty('--glow-x', `${glowX}%`);
    el.style.setProperty('--glow-y', `${glowY}%`);
  };

  const handleMouseLeave = () => {
    const el = avatarRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glow-x', '50%');
    el.style.setProperty('--glow-y', '18%');
  };

  return (
    <header id="hero" className="hero-section">
      {/* Background SVG traces */}
      <div className="hero-bg-circuit">
        <svg width="100%" height="100%" opacity="0.04" stroke="var(--olive-signal)">
          <path d="M 0 100 H 300 L 350 150 V 300 L 400 350 H 700" fill="none" strokeWidth="2" />
          <path d="M 800 200 H 600 L 550 250 V 450 L 500 500 H 200" fill="none" strokeWidth="2" />
        </svg>
      </div>

      <div className="container hero-container">
        <div className="trace-anchor" data-id="hero" id="anchor-hero"></div>

        <motion.div
          className="hero-grid"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left: Text and CTAs */}
          <div className="hero-main">
            <div className="hero-eyebrow-container">
              <Cpu size={14} className="hero-eyebrow-icon" />
              <span className="eyebrow">FULL-STACK DEVELOPER | UI/UX DESIGNER</span>
            </div>

            <h1 className="hero-title">Mohamed Mohamed Gaber</h1>

            <p className="hero-subtitle">
              BIS graduate (GPA 3.89/4.0) from AAST Cairo, designing interfaces in{' '}
              <span className="highlight-signal">Figma</span> and building full-stack products with{' '}
              <span className="highlight-crimson">React, React Native, Node.js &amp; PHP</span>.
            </p>

            <div className="hero-actions">
              <a
                href="#work"
                className="btn btn-primary"
                onClick={(e) => handleSlowSlideTo(e, 'work', 1750)}
              >
                View Work
              </a>
              <a href="/assets/Mohamed Mohamed Gaber Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Get Resume</a>
            </div>
          </div>

          {/* Right: Luminous Ring Circular Portrait */}
          <div className="hero-profile">
            <div
              className="hero-avatar-wrapper"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="hero-avatar-glow" aria-hidden="true"></div>
              <div className="hero-portrait-tilt" ref={avatarRef}>
                <svg className="hero-circle-arcs" viewBox="0 0 380 380" aria-hidden="true">
                  <path
                    className="hero-arc-primary"
                    d="M 28 190 A 162 162 0 0 1 190 28"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    className="hero-arc-secondary"
                    d="M 352 190 A 162 162 0 0 1 190 352"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="hero-circle-outer">
                  <div className="hero-circle-frame">
                    <img
                      src="/assets/profile.jpeg"
                      alt="Mohamed Mohamed Gaber"
                      className="hero-avatar-img"
                    />
                    <div className="hero-circle-sheen" aria-hidden="true"></div>
                    <div className="hero-circle-glint" aria-hidden="true"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll down to About section"
        onClick={(e) => handleSlowSlideTo(e, 'about', 1400)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        whileHover={{ opacity: 1 }}
        transition={{ opacity: { delay: 0.35, duration: 0.25 } }}
      >
        <span className="scroll-text">SYSTEM LOGIC BELOW</span>
        <ArrowDown size={14} className="scroll-arrow" />
      </motion.a>
    </header>
  );
}
