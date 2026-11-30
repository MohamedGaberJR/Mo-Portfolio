import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const avatarRef = useRef(null);
  const slideRafRef = useRef(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    return () => {
      if (slideRafRef.current) window.cancelAnimationFrame(slideRafRef.current);
    };
  }, []);

  const handleSlowSlideTo = (e, sectionId, duration = 1400) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) return;

    const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 24);
    if (prefersReducedMotion) {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      return;
    }

    if (slideRafRef.current) window.cancelAnimationFrame(slideRafRef.current);

    const startY = window.scrollY;
    const distance = targetY - startY;
    const startTime = performance.now();

    const stopSlide = () => {
      if (slideRafRef.current) {
        window.cancelAnimationFrame(slideRafRef.current);
        slideRafRef.current = 0;
      }
      window.removeEventListener('wheel', stopSlide);
      window.removeEventListener('touchstart', stopSlide);
    };

    window.addEventListener('wheel', stopSlide, { passive: true, once: true });
    window.addEventListener('touchstart', stopSlide, { passive: true, once: true });

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo({ top: startY + distance * eased, behavior: 'auto' });

      if (t < 1) {
        slideRafRef.current = window.requestAnimationFrame(step);
      } else {
        stopSlide();
      }
    };

    slideRafRef.current = window.requestAnimationFrame(step);
  };

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const el = avatarRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const normX = x / (rect.width / 2);
    const normY = y / (rect.height / 2);
    const tiltX = -normY * 12;
    const tiltY = normX * 12;

    el.style.setProperty('--tilt-x', `${tiltX}deg`);
    el.style.setProperty('--tilt-y', `${tiltY}deg`);
  };

  const handleMouseLeave = () => {
    const el = avatarRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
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
              <span className="highlight-crimson">React, Node.js, PHP &amp; Python</span>.
            </p>

            <div className="hero-actions">
              <a
                href="#work"
                className="btn btn-primary"
                onClick={(e) => handleSlowSlideTo(e, 'work', 1750)}
              >
                View Work
              </a>
              <a href="/assets/Mohamed Gaber CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Get Resume</a>
            </div>
          </div>

          {/* Right: Large circular profile image */}
          <div className="hero-profile">
            <div
              className="hero-avatar-wrapper"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="avatar-orbit-ring"></div>
              <div className="hero-avatar-bezel" ref={avatarRef}>
                <img src="/assets/profile.jpeg" alt="Mohamed Mohamed Gaber" className="hero-avatar-img" />
                <div className="hero-avatar-hud"></div>
              </div>
              <span className="avatar-node node-top"></span>
              <span className="avatar-node node-right"></span>
              <span className="avatar-node node-bottom"></span>
              <span className="avatar-node node-left"></span>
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
