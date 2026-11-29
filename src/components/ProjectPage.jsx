import React, { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Maximize2,
  Monitor,
  Smartphone,
  X
} from 'lucide-react';
import { projects } from '../data/projects';
import './ProjectPage.css';

export default function ProjectPage({ projectId, onBack, onNavigateProject }) {
  const projectIndex = projects.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeDesktopIdx, setActiveDesktopIdx] = useState(0);

  const { scrollYProgress } = useScroll();
  const circuitParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  const gallery = project?.gallery || [];
  const photoSlots = project?.photoSlots || [];

  const desktopItems = gallery
    .map((item, idx) => ({ item, galleryIndex: idx, isSlot: false }))
    .filter(({ item }) => item.orientation !== 'mobile');

  const mobileItems = gallery
    .map((item, idx) => ({ item, galleryIndex: idx, isSlot: false }))
    .filter(({ item }) => item.orientation === 'mobile');

  const desktopSlots = photoSlots
    .filter((slot) => slot.type !== 'mobile')
    .map((slot) => ({ item: slot, isSlot: true }));

  const mobileSlots = photoSlots
    .filter((slot) => slot.type === 'mobile')
    .map((slot) => ({ item: slot, isSlot: true }));

  const browserSlides = desktopItems.length > 0 ? desktopItems : desktopSlots;
  const mobileSlides = mobileItems.length > 0 ? mobileItems : mobileSlots;

  const prevProject =
    projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1];
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : projects[0];

  useEffect(() => {
    setLightboxIndex(null);
    setActiveDesktopIdx(0);
  }, [projectId]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevImage = useCallback(() => {
    if (gallery.length <= 1) return;
    setLightboxIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  }, [gallery.length]);

  const showNextImage = useCallback(() => {
    if (gallery.length <= 1) return;
    setLightboxIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  }, [gallery.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevImage();
      if (e.key === 'ArrowRight') showNextImage();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrevImage, showNextImage]);

  if (!project) {
    return (
      <main className="project-page">
        <div className="container">
          <div className="project-not-found pcb-corners">
            <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
            <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
            <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
            <span className="pcb-corner pcb-corner-br" aria-hidden="true" />
            <span className="eyebrow">ERR_404 // REGISTER NOT FOUND</span>
            <h1>Project Module Not Found</h1>
            <p>The requested project chip does not exist on this board.</p>
            <button type="button" className="btn btn-primary" onClick={onBack}>
              <ArrowLeft size={14} /> Return to Board
            </button>
          </div>
        </div>
      </main>
    );
  }

  const activeLightboxItem = lightboxIndex !== null ? gallery[lightboxIndex] : null;
  const activeBrowserSlide = browserSlides[activeDesktopIdx] || browserSlides[0] || null;

  const pageThemeClass =
    project.id === 'mg-trade'
      ? 'project-page--mg-trade'
      : project.id === 'pdpl-game'
        ? 'project-page--pdpl-game'
        : '';

  return (
    <main className={`project-page ${pageThemeClass}`}>
      {/* Scroll-Driven PCB Circuit Backdrop */}
      <div className="project-circuit-bg" aria-hidden="true">
        <motion.svg
          viewBox="0 0 1200 1050"
          preserveAspectRatio="xMidYMin slice"
          className="project-circuit-svg"
          style={{ y: circuitParallaxY }}
        >
          <g fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 60 40 V 220 L 130 290 V 600 L 80 650 V 1000" className="pcb-trace-primary" />
            <path d="M 105 90 H 240 L 290 140 V 350 L 230 410 H 90" className="pcb-trace-signal" />
            <path d="M 1140 60 V 260 L 1060 340 V 660 L 1120 720 V 1010" className="pcb-trace-primary" />
            <path d="M 1095 140 H 950 L 900 190 V 450 L 970 520 H 1110" className="pcb-trace-signal" />
          </g>
          <g className="pcb-solder-nodes">
            <circle cx="60" cy="40" r="4" className="pcb-node-ring" />
            <circle cx="130" cy="290" r="5" className="pcb-node-core" />
            <circle cx="290" cy="140" r="4" className="pcb-node-core" />
            <circle cx="80" cy="650" r="5" className="pcb-node-ring" />
            <circle cx="1140" cy="60" r="4" className="pcb-node-ring" />
            <circle cx="1060" cy="340" r="5" className="pcb-node-core" />
            <circle cx="900" cy="190" r="4" className="pcb-node-core" />
            <circle cx="1120" cy="720" r="5" className="pcb-node-ring" />
          </g>
        </motion.svg>
      </div>

      <div className="container project-page-container">
        {/* Top breadcrumb & back button */}
        <div className="project-topbar">
          <button type="button" className="back-chip-btn" onClick={onBack}>
            <ArrowLeft size={14} />
            <span>BACK TO PORTFOLIO</span>
          </button>

          <div className="project-breadcrumb">
            <span>ROOT</span>
            <span className="crumb-sep">//</span>
            <span>PROJECTS</span>
            <span className="crumb-sep">//</span>
            <span className="crumb-active">{project.id.toUpperCase()}</span>
          </div>
        </div>

        {/* Project Hero Header */}
        <section className="project-hero-card pcb-corners">
          <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
          <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
          <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
          <span className="pcb-corner pcb-corner-br" aria-hidden="true" />

          <div className="project-hero-meta">
            <span className="project-badge">{project.badge}</span>
            <span className="project-period">{project.period}</span>
          </div>

          <h1 className="project-hero-title">{project.title}</h1>
          <p className="project-hero-subtitle">{project.subtitle}</p>

          <div className="project-hero-role">
            <span className="role-lbl">ROLE:</span>
            <span className="role-val">{project.role}</span>
          </div>

          <p className="project-hero-overview">{project.overview || project.description}</p>

          {project.notice && (
            <div className="project-notice-banner" role="note">
              <AlertTriangle size={18} className="notice-icon" />
              <div className="notice-content">
                <span className="notice-title">{project.notice.title}</span>
                <p className="notice-body">{project.notice.body}</p>
              </div>
            </div>
          )}

          <div className="project-hero-tech">
            {project.tech.map((tag) => (
              <span key={tag} className="project-tech-chip">
                {tag}
              </span>
            ))}
          </div>

          {project.links && (
            <div className="project-hero-actions">
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {project.links.demoLabel || 'Live Demo'} <ExternalLink size={14} />
                </a>
              )}
              {project.links.manual && (
                <a
                  href={project.links.manual}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  {project.links.manualLabel || 'Documentation'} <FileText size={14} />
                </a>
              )}
            </div>
          )}
        </section>

        {/* Visual Gallery & Showcase */}
        <section className="project-gallery-section">
          <div className="project-section-head">
            <span className="eyebrow">01 // VISUAL INTERFACE &amp; GALLERY</span>
            <h2 className="project-section-title">Project Screenshots</h2>
            <p className="project-section-desc">
              {gallery.length > 0
                ? 'Switch between full-resolution views or click any device screen to inspect in lightbox mode.'
                : 'Structured desktop and mobile showcase frames ready for your project captures.'}
            </p>
            {project.notice && (
              <div className="gallery-demo-strip" role="note">
                <AlertTriangle size={14} />
                <span>
                  Demo Preview Only — Names, emails, scores, and metrics below are non-real sample data while major project updates are in progress.
                </span>
              </div>
            )}
          </div>

          {/* Desktop / Main Browser Showcase */}
          {activeBrowserSlide && (
            <div className="browser-showcase pcb-corners">
              <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
              <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
              <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
              <span className="pcb-corner pcb-corner-br" aria-hidden="true" />

              <div className="browser-topbar">
                <div className="browser-dots" aria-hidden="true">
                  <span className="b-dot b-dot-red" />
                  <span className="b-dot b-dot-amber" />
                  <span className="b-dot b-dot-green" />
                </div>
                <div className="browser-address">
                  <Globe size={12} />
                  <span>
                    {project.id}.preview // {activeBrowserSlide.item.tag || 'VIEW'} ({activeDesktopIdx + 1}/{browserSlides.length})
                  </span>
                </div>
                {!activeBrowserSlide.isSlot ? (
                  <button
                    type="button"
                    className="browser-expand-btn"
                    onClick={() => setLightboxIndex(activeBrowserSlide.galleryIndex)}
                  >
                    <Maximize2 size={13} />
                    <span>FULLSCREEN</span>
                  </button>
                ) : (
                  <span className="browser-slot-badge">SLOT READY</span>
                )}
              </div>

              {!activeBrowserSlide.isSlot ? (
                <div
                  className="browser-viewport"
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightboxIndex(activeBrowserSlide.galleryIndex)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(activeBrowserSlide.galleryIndex);
                    }
                  }}
                >
                  <img
                    src={activeBrowserSlide.item.src}
                    alt={activeBrowserSlide.item.title}
                    className="browser-img"
                    decoding="async"
                  />
                  <div className="browser-hover-hint">
                    <Maximize2 size={16} />
                    <span>CLICK TO EXPAND</span>
                  </div>
                </div>
              ) : (
                <div className="browser-slot-stage">
                  <div className="slot-stage-icon">
                    <Monitor size={28} />
                  </div>
                  <span className="slot-stage-tag">{activeBrowserSlide.item.tag || 'DESKTOP VIEW'}</span>
                  <h3 className="slot-stage-title">{activeBrowserSlide.item.label}</h3>
                  <p className="slot-stage-hint">{activeBrowserSlide.item.hint}</p>
                </div>
              )}

              <div className="browser-caption-bar">
                <div className="browser-caption-text">
                  <h3>{activeBrowserSlide.isSlot ? activeBrowserSlide.item.label : activeBrowserSlide.item.title}</h3>
                  <p>
                    {activeBrowserSlide.isSlot
                      ? activeBrowserSlide.item.hint
                      : activeBrowserSlide.item.caption}
                  </p>
                </div>

                {browserSlides.length > 1 && (
                  <div className="browser-arrows">
                    <button
                      type="button"
                      className="browser-arrow-btn"
                      aria-label="Previous desktop view"
                      onClick={() =>
                        setActiveDesktopIdx((prev) =>
                          prev === 0 ? browserSlides.length - 1 : prev - 1
                        )
                      }
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="browser-arrow-btn"
                      aria-label="Next desktop view"
                      onClick={() =>
                        setActiveDesktopIdx((prev) =>
                          prev === browserSlides.length - 1 ? 0 : prev + 1
                        )
                      }
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>

              {browserSlides.length > 1 && (
                <div className="browser-thumbs-strip" role="tablist" aria-label="Desktop views">
                  {browserSlides.map(({ item, isSlot }, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeDesktopIdx}
                      className={`browser-thumb-btn ${idx === activeDesktopIdx ? 'active' : ''}`}
                      onClick={() => setActiveDesktopIdx(idx)}
                    >
                      <div className="browser-thumb-index">
                        {isSlot ? <ImageIcon size={13} /> : <Monitor size={13} />}
                        <span>0{idx + 1}</span>
                      </div>
                      <div className="browser-thumb-meta">
                        <span className="browser-thumb-title">{isSlot ? item.label : item.title}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Unified Mobile Showcase Box */}
          {mobileSlides.length > 0 && (
            <div className="mobile-showcase-box pcb-corners">
              <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
              <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
              <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
              <span className="pcb-corner pcb-corner-br" aria-hidden="true" />

              <div className="mobile-showcase-header">
                <div className="mobile-header-title">
                  <Smartphone size={15} className="mobile-header-icon" />
                  <span>MOBILE RESPONSIVE SUITE // {mobileSlides.length} VIEWS</span>
                </div>
                <span className="mobile-header-hint">
                  {mobileItems.length > 0 ? 'CLICK ANY DEVICE TO EXPAND' : 'MOBILE SCREEN SLOTS READY'}
                </span>
              </div>

              <div className="mobile-triptych-stage">
                {mobileSlides.map(({ item, galleryIndex, isSlot }, mIdx) => {
                  const isCenter = mobileSlides.length === 3 && mIdx === 1;
                  return (
                    <div
                      key={mIdx}
                      className={`showcase-phone-item ${isCenter ? 'is-center' : ''} ${isSlot ? 'is-slot' : ''}`}
                      role={!isSlot ? 'button' : undefined}
                      tabIndex={!isSlot ? 0 : undefined}
                      onClick={!isSlot ? () => setLightboxIndex(galleryIndex) : undefined}
                      onKeyDown={
                        !isSlot
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setLightboxIndex(galleryIndex);
                              }
                            }
                          : undefined
                      }
                    >
                      <div className="showcase-phone-bezel">
                        <div className="showcase-phone-notch" aria-hidden="true">
                          <span className="notch-lens" />
                        </div>
                        <div className="showcase-phone-screen">
                          {!isSlot ? (
                            <>
                              <img
                                src={item.src}
                                alt={item.title}
                                className="showcase-phone-img"
                                loading="lazy"
                                decoding="async"
                              />
                              <div className="showcase-phone-overlay">
                                <Maximize2 size={16} />
                                <span>ZOOM</span>
                              </div>
                            </>
                          ) : (
                            <div className="showcase-phone-placeholder">
                              <ImageIcon size={22} className="placeholder-icon" />
                              <span className="placeholder-title">{item.label}</span>
                              <span className="placeholder-hint">{item.hint}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="showcase-phone-label">
                        <span className="phone-tag">{item.tag || `MOBILE 0${mIdx + 1}`}</span>
                        <span className="phone-title">{isSlot ? item.label : item.title}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Engineering Deliverables */}
        <section className="project-details-section">
          <div className="project-section-head">
            <span className="eyebrow">02 // SYSTEM BREAKDOWN</span>
            <h2 className="project-section-title">Key Contributions &amp; Deliverables</h2>
          </div>

          <div className="deliverables-panel pcb-corners">
            <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
            <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
            <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
            <span className="pcb-corner pcb-corner-br" aria-hidden="true" />

            <ul className="deliverables-list">
              {project.bullets.map((bullet, idx) => (
                <li key={idx} className="deliverable-item">
                  <CheckSquare size={15} className="deliverable-icon" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <nav className="project-pager" aria-label="Project navigation">
          <button
            type="button"
            className="pager-card"
            onClick={() => onNavigateProject(prevProject.id)}
          >
            <span className="pager-dir">
              <ArrowLeft size={13} /> PREVIOUS MODULE
            </span>
            <span className="pager-title">{prevProject.title}</span>
            <span className="pager-sub">{prevProject.subtitle}</span>
          </button>

          <button
            type="button"
            className="pager-card pager-card-next"
            onClick={() => onNavigateProject(nextProject.id)}
          >
            <span className="pager-dir">
              NEXT MODULE <ArrowRight size={13} />
            </span>
            <span className="pager-title">{nextProject.title}</span>
            <span className="pager-sub">{nextProject.subtitle}</span>
          </button>
        </nav>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={closeLightbox}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-topbar">
              <span className="lightbox-counter">
                IMAGE {lightboxIndex + 1} / {gallery.length}
                {activeLightboxItem.tag ? ` // ${activeLightboxItem.tag}` : ''}
              </span>
              <button
                type="button"
                className="lightbox-close"
                onClick={closeLightbox}
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>

            <div className="lightbox-stage">
              {gallery.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  onClick={showPrevImage}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="lightbox-img"
              />

              {gallery.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  onClick={showNextImage}
                  aria-label="Next image"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            <div className="lightbox-caption">
              <h3>{activeLightboxItem.title}</h3>
              {activeLightboxItem.caption && <p>{activeLightboxItem.caption}</p>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
