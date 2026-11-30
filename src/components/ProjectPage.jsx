import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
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
  Layers,
  Maximize2,
  Monitor,
  Smartphone,
  Users,
  X
} from 'lucide-react';
import { projects } from '../data/projects';
import './ProjectPage.css';

const THEME_VAR_MAP = {
  bgBase: '--bg-base',
  bgPanel: '--bg-panel',
  bgElevated: '--bg-elevated',
  primary: '--olive-primary',
  primaryRgb: '--olive-primary-rgb',
  signal: '--olive-signal',
  signalRgb: '--olive-signal-rgb',
  bright: '--olive-bright',
  brightRgb: '--olive-bright-rgb',
  textPrimary: '--text-primary',
  textHighlight: '--text-highlight',
  textMuted: '--text-muted',
  glassBg: '--glass-bg'
};

const DYNAMIC_THEME_PROPS = [
  ...Object.values(THEME_VAR_MAP),
  '--olive-signal-glow',
  '--olive-bright-glow',
  '--border-subtle',
  '--border-active',
  '--glass-border',
  '--gradient-section-divider'
];

export default function ProjectPage({ projectId, onBack, onNavigateProject }) {
  const navigableProjects = useMemo(
    () => projects.filter((p) => p.hasPage !== false),
    []
  );
  const projectIndex = navigableProjects.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? navigableProjects[projectIndex] : null;
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [desktopIndices, setDesktopIndices] = useState({});
  const [roleSelections, setRoleSelections] = useState({});
  const [activeShowcaseId, setActiveShowcaseId] = useState('all');
  const [scrolledShowcaseId, setScrolledShowcaseId] = useState(null);
  const showcaseRefs = useRef({});

  const { scrollYProgress } = useScroll();
  const circuitParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  const isMultiShowcase = Array.isArray(project?.showcases) && project.showcases.length > 0;

  const { showcases, allGalleryItems } = useMemo(() => {
    if (!project) return { showcases: [], allGalleryItems: [] };

    const rawShowcases = isMultiShowcase
      ? project.showcases
      : [
        {
          id: project.id,
          title: project.title,
          gallery: project.gallery || [],
          photoSlots: project.photoSlots || []
        }
      ];

    const flatGallery = [];
    const mapGalleryItems = (items, showcase) =>
      (items || []).map((item) => {
        const globalIndex = flatGallery.length;
        flatGallery.push({
          ...item,
          showcaseId: isMultiShowcase ? showcase.id : null,
          showcaseTitle: isMultiShowcase ? showcase.title : null
        });
        return { item, galleryIndex: globalIndex, isSlot: false };
      });

    const normalized = rawShowcases.map((showcase) => {
      const showcaseGallery = mapGalleryItems(showcase.gallery, showcase);

      const desktopItems = showcaseGallery.filter(({ item }) => item.orientation !== 'mobile');
      const mobileItems = showcaseGallery.filter(({ item }) => item.orientation === 'mobile');

      const slots = showcase.photoSlots || [];
      const desktopSlots = slots
        .filter((slot) => slot.type !== 'mobile')
        .map((slot) => ({ item: slot, isSlot: true }));
      const mobileSlots = slots
        .filter((slot) => slot.type === 'mobile')
        .map((slot) => ({ item: slot, isSlot: true }));

      const normalizedRoleViews = (showcase.roleViews || []).map((rv) => {
        const rvSlides = mapGalleryItems(rv.gallery, {
          id: showcase.id,
          title: `${showcase.title} (${rv.label})`
        });
        return {
          ...rv,
          mobileSlides: rvSlides,
          hasRealMobile: rvSlides.length > 0
        };
      });

      const rolePhotoCount = normalizedRoleViews.reduce(
        (sum, rv) => sum + rv.mobileSlides.length,
        0
      );

      return {
        ...showcase,
        photoCount: showcaseGallery.length + rolePhotoCount,
        slotCount: slots.length,
        browserSlides: desktopItems.length > 0 ? desktopItems : desktopSlots,
        mobileSlides: mobileItems.length > 0 ? mobileItems : mobileSlots,
        hasRealMobile: mobileItems.length > 0,
        roleViews: normalizedRoleViews
      };
    });

    return { showcases: normalized, allGalleryItems: flatGallery };
  }, [project, isMultiShowcase]);

  const visibleShowcases =
    isMultiShowcase && activeShowcaseId !== 'all'
      ? showcases.filter((s) => s.id === activeShowcaseId)
      : showcases;

  const pagerProjects = useMemo(
    () => navigableProjects.filter((p) => !p.hideFromWork),
    [navigableProjects]
  );
  const pagerIndex = pagerProjects.findIndex((p) => p.id === projectId);
  const prevProject =
  pagerIndex > 0
    ? pagerProjects[pagerIndex - 1]
    : pagerProjects[pagerProjects.length - 1];
  const nextProject =
  pagerIndex >= 0 && pagerIndex < pagerProjects.length - 1
    ? pagerProjects[pagerIndex + 1]
    : pagerProjects[0];

  useEffect(() => {
    setLightboxIndex(null);
    setDesktopIndices({});
    setRoleSelections({});
    setActiveShowcaseId('all');
    setScrolledShowcaseId(null);
  }, [projectId]);

  useEffect(() => {
    if (!isMultiShowcase) {
      setScrolledShowcaseId(null);
      return undefined;
    }
    if (activeShowcaseId !== 'all') {
      setScrolledShowcaseId(activeShowcaseId);
      return undefined;
    }

    let rafId = 0;
    const updateThemeFromScroll = () => {
      rafId = 0;
      const anchorY = window.innerHeight * 0.42;
      const orderedElements = showcases
        .map((s) => ({ id: s.id, el: showcaseRefs.current[s.id] }))
        .filter((entry) => Boolean(entry.el));

      if (orderedElements.length === 0) {
        setScrolledShowcaseId(null);
        return;
      }

      const firstRect = orderedElements[0].el.getBoundingClientRect();
      if (firstRect.top > window.innerHeight * 0.72) {
        setScrolledShowcaseId(null);
        return;
      }

      let bestId = orderedElements[0].id;
      let bestDist = Infinity;

      for (const { id, el } of orderedElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY && rect.bottom >= anchorY) {
          bestId = id;
          bestDist = 0;
          break;
        }
        const dist = anchorY < rect.top ? rect.top - anchorY : anchorY - rect.bottom;
        if (dist < bestDist) {
          bestDist = dist;
          bestId = id;
        }
      }

      setScrolledShowcaseId((prev) => (prev === bestId ? prev : bestId));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateThemeFromScroll);
      }
    };

    updateThemeFromScroll();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isMultiShowcase, activeShowcaseId, showcases]);

  const activeLightboxItem = lightboxIndex !== null ? allGalleryItems[lightboxIndex] : null;
  const resolvedThemeShowcaseId = isMultiShowcase
    ? activeLightboxItem?.showcaseId ||
    (activeShowcaseId !== 'all' ? activeShowcaseId : scrolledShowcaseId)
    : null;
  const activeTheme =
    (resolvedThemeShowcaseId &&
      showcases.find((s) => s.id === resolvedThemeShowcaseId)?.theme) ||
    null;

  useEffect(() => {
    const root = document.documentElement;
    if (!activeTheme) {
      root.classList.remove('theme-dynamic-showcase');
      DYNAMIC_THEME_PROPS.forEach((prop) => root.style.removeProperty(prop));
      return undefined;
    }

    root.classList.add('theme-dynamic-showcase');
    Object.entries(THEME_VAR_MAP).forEach(([key, cssVar]) => {
      if (activeTheme[key]) {
        root.style.setProperty(cssVar, activeTheme[key]);
      }
    });
    root.style.setProperty('--olive-signal-glow', `rgba(${activeTheme.signalRgb}, 0.28)`);
    root.style.setProperty('--olive-bright-glow', `rgba(${activeTheme.brightRgb}, 0.18)`);
    root.style.setProperty('--border-subtle', `rgba(${activeTheme.primaryRgb}, 0.28)`);
    root.style.setProperty('--border-active', `rgba(${activeTheme.signalRgb}, 0.55)`);
    root.style.setProperty('--glass-border', `rgba(${activeTheme.primaryRgb}, 0.3)`);
    root.style.setProperty(
      '--gradient-section-divider',
      `linear-gradient(90deg, transparent, ${activeTheme.primary}, ${activeTheme.signal}, ${activeTheme.primary}, transparent)`
    );

    return () => {
      root.classList.remove('theme-dynamic-showcase');
      DYNAMIC_THEME_PROPS.forEach((prop) => root.style.removeProperty(prop));
    };
  }, [activeTheme]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevImage = useCallback(() => {
    if (allGalleryItems.length <= 1) return;
    setLightboxIndex((prev) => (prev === 0 ? allGalleryItems.length - 1 : prev - 1));
  }, [allGalleryItems.length]);

  const showNextImage = useCallback(() => {
    if (allGalleryItems.length <= 1) return;
    setLightboxIndex((prev) => (prev === allGalleryItems.length - 1 ? 0 : prev + 1));
  }, [allGalleryItems.length]);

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

  const setShowcaseDesktopIdx = useCallback((showcaseId, nextOrUpdater, slideCount) => {
    setDesktopIndices((prev) => {
      const current = prev[showcaseId] || 0;
      const next =
        typeof nextOrUpdater === 'function' ? nextOrUpdater(current, slideCount) : nextOrUpdater;
      return { ...prev, [showcaseId]: next };
    });
  }, []);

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

  const pageThemeClass =
    project.id === 'carkit'
      ? 'project-page--carkit'
      : project.id === 'mg-trade'
        ? 'project-page--mg-trade'
        : project.id === 'pdpl-game'
          ? 'project-page--pdpl-game'
          : project.id === 'cib-certificate'
    ? 'project-page--cib-certificate'
    : isMultiShowcase
      ? 'project-page--dynamic-theme'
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
          {project.id === 'carkit' && (
            <g className="carkit-bg-drift" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Sweeping background tire drift arcs */}
              <path
                d="M 18 760 C 120 690, 210 560, 145 430 C 100 340, 175 230, 260 175"
                className="carkit-bg-skid"
              />
              <path
                d="M 38 776 C 142 706, 232 574, 167 444 C 122 354, 197 244, 282 189"
                className="carkit-bg-skid carkit-bg-skid--alt"
              />
              <path
                d="M 1180 860 C 1065 780, 995 640, 1055 510 C 1100 415, 1020 315, 935 250"
                className="carkit-bg-skid"
              />
              <path
                d="M 1160 876 C 1045 796, 975 656, 1035 526 C 1080 431, 1000 331, 915 266"
                className="carkit-bg-skid carkit-bg-skid--alt"
              />
              {/* Corner drift chevron road signs */}
              <path d="M 150 515 L 166 530 L 150 545 M 168 515 L 184 530 L 168 545" className="carkit-bg-chevron" />
              <path d="M 1052 575 L 1036 590 L 1052 605 M 1034 575 L 1018 590 L 1034 605" className="carkit-bg-chevron" />
            </g>
          )}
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
            <span>{project.breadcrumbGroup || 'PROJECTS'}</span>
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
            <span className="role-lbl">{project.roleLabel || 'ROLE'}:</span>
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

          {project.id === 'carkit' && (
            <div className="carkit-drift-stage" aria-hidden="true">
              <div className="carkit-drift-hud">
                <div className="carkit-drift-sign-badge">
                  <svg width="24" height="24" viewBox="0 0 32 32" className="drift-warning-sign">
                    <rect
                      x="16"
                      y="2"
                      width="19.8"
                      height="19.8"
                      rx="2.5"
                      transform="rotate(45 16 2)"
                      fill="rgba(205, 66, 168, 0.14)"
                      stroke="#CD42A8"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M11 21 C14 18.5, 11 16, 15 14 M21 21 C18 18.5, 21 16, 17 14"
                      fill="none"
                      stroke="#E8DDF7"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M11 11.5 L14.5 9.5 L19 10 L21.5 11.8 L21 13.8 L11 13.8 Z"
                      fill="#CD42A8"
                    />
                  </svg>
                  <span>DRIFT ZONE // AUTOMOTIVE APP CONCEPT</span>
                </div>

                <div className="carkit-chevrons-pill">
                  <span className="chevron-glyph">&gt;&gt;&gt;</span>
                  <span>APEX TURN · DARK UI</span>
                </div>
              </div>

              <div className="carkit-drift-canvas">
                <svg viewBox="0 0 760 220" className="carkit-drift-svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="ck-skid-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#CD42A8" stopOpacity="0" />
                      <stop offset="45%" stopColor="#CD42A8" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#E8DDF7" stopOpacity="0.95" />
                    </linearGradient>
                    <linearGradient id="ck-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#E8DDF7" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#CD42A8" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="ck-car-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#CD42A8" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#0B0217" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>

                  {/* Track asphalt curve & apex curb markers */}
                  <path
                    d="M 20 198 Q 320 170 740 184"
                    fill="none"
                    stroke="rgba(232, 221, 247, 0.14)"
                    strokeWidth="1.5"
                    strokeDasharray="10 10"
                  />

                  {/* Corner chevron road sign posts along curve */}
                  <g className="carkit-road-signs">
                    <rect x="612" y="42" width="38" height="24" rx="4" fill="#130526" stroke="#CD42A8" strokeWidth="1.3" />
                    <path d="M622 48 L630 54 L622 60 M634 48 L642 54 L634 60" fill="none" stroke="#E8DDF7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="631" y1="66" x2="631" y2="108" stroke="rgba(232, 221, 247, 0.35)" strokeWidth="1.5" />

                    <rect x="668" y="54" width="38" height="24" rx="4" fill="#130526" stroke="#CD42A8" strokeWidth="1.3" />
                    <path d="M678 60 L686 66 L678 72 M690 60 L698 66 L690 72" fill="none" stroke="#E8DDF7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="687" y1="78" x2="687" y2="116" stroke="rgba(232, 221, 247, 0.35)" strokeWidth="1.5" />
                  </g>

                  {/* Twin sweeping drift skid marks */}
                  <path
                    d="M 40 195 C 150 205, 250 178, 332 146"
                    fill="none"
                    stroke="url(#ck-skid-grad)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    className="ck-skid-line"
                  />
                  <path
                    d="M 58 206 C 170 214, 272 188, 355 154"
                    fill="none"
                    stroke="url(#ck-skid-grad)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    className="ck-skid-line ck-skid-line--delayed"
                  />

                  {/* Drift tire smoke wisps */}
                  <g className="ck-smoke-group" fill="none" stroke="#E8DDF7" strokeLinecap="round">
                    <path d="M 272 152 Q 252 138 232 146 Q 212 154 195 140" strokeWidth="2" opacity="0.32" />
                    <path d="M 294 162 Q 268 172 246 164 Q 222 158 204 170" strokeWidth="1.6" opacity="0.22" />
                    <circle cx="264" cy="148" r="10" fill="rgba(205, 66, 168, 0.14)" stroke="none" />
                    <circle cx="242" cy="156" r="14" fill="rgba(232, 221, 247, 0.08)" stroke="none" />
                  </g>

                  {/* Angled drifting coupe car */}
                  <g transform="translate(310, 74) rotate(-6)" className="ck-drift-car">
                    {/* Ground neon underglow */}
                    <ellipse cx="145" cy="78" rx="125" ry="12" fill="rgba(205, 66, 168, 0.22)" />

                    {/* Headlight beam */}
                    <polygon points="274,42 368,18 368,62" fill="url(#ck-beam-grad)" />

                    {/* Tail-light drift streak */}
                    <line x1="-58" y1="42" x2="12" y2="42" stroke="#CD42A8" strokeWidth="2.5" opacity="0.7" />
                    <line x1="-38" y1="48" x2="14" y2="48" stroke="#E8DDF7" strokeWidth="1.4" opacity="0.45" />

                    {/* Rear spoiler */}
                    <path d="M 10 26 L 26 26 L 32 34 L 16 34 Z" fill="#CD42A8" />

                    {/* Car body silhouette */}
                    <path
                      d="M 18 52 Q 22 36, 48 32 L 94 28 Q 124 8, 168 10 L 218 28 Q 262 32, 276 46 L 278 62 Q 268 68, 250 68 L 42 68 Q 22 68, 18 52 Z"
                      fill="url(#ck-car-fill)"
                      stroke="#CD42A8"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />

                    {/* Cabin / glass */}
                    <path
                      d="M 104 28 Q 128 14, 165 15 L 204 29 Z"
                      fill="rgba(232, 221, 247, 0.14)"
                      stroke="#E8DDF7"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />

                    {/* Side speed accent line */}
                    <path d="M 58 49 L 228 46" stroke="#E8DDF7" strokeWidth="1.3" opacity="0.65" />

                    {/* Headlight & Tail light */}
                    <ellipse cx="272" cy="46" rx="5" ry="3" fill="#E8DDF7" />
                    <ellipse cx="22" cy="43" rx="4.5" ry="2.2" fill="#ff3b82" />

                    {/* Rear Wheel */}
                    <g transform="translate(68, 66)">
                      <circle r="17" fill="#0B0217" stroke="#CD42A8" strokeWidth="2.2" />
                      <circle r="9" fill="none" stroke="#E8DDF7" strokeWidth="1.3" strokeDasharray="4 3" className="ck-wheel-spin" />
                      <circle r="3" fill="#CD42A8" />
                    </g>

                    {/* Front Wheel */}
                    <g transform="translate(226, 66)">
                      <circle r="17" fill="#0B0217" stroke="#CD42A8" strokeWidth="2.2" />
                      <circle r="9" fill="none" stroke="#E8DDF7" strokeWidth="1.3" strokeDasharray="4 3" className="ck-wheel-spin" />
                      <circle r="3" fill="#CD42A8" />
                    </g>
                  </g>
                </svg>

                <div className="carkit-idea-chips">
                  <span className="idea-chip">BUY &amp; SELL CARS</span>
                  <span className="idea-chip">AUTO SERVICES &amp; REPAIR</span>
                  <span className="idea-chip">RENTALS &amp; INSURANCE</span>
                  <span className="idea-chip">APPLIED ADMIN PORTAL</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Visual Gallery & Showcase */}
        <section className="project-gallery-section">
          <div className="project-section-head">
            <span className="eyebrow">01 // VISUAL INTERFACE &amp; GALLERY</span>
            <h2 className="project-section-title">
              {project.galleryTitle ||
                (isMultiShowcase ? 'Client Website Showcases' : 'Project Screenshots')}
            </h2>
            <p className="project-section-desc">
              {project.galleryDescription ||
                (isMultiShowcase
                  ? 'Browse individual client websites — filter by client below or click any screen to expand.'
                  : allGalleryItems.length > 0
                    ? 'Switch between full-resolution views or click any device screen to inspect in lightbox mode.'
                    : 'Structured desktop and mobile showcase frames ready for your project captures.')}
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

          {isMultiShowcase && showcases.length > 1 && (
            <div className="showcase-switcher" role="tablist" aria-label="Filter client showcases">
              <button
                type="button"
                role="tab"
                aria-selected={activeShowcaseId === 'all'}
                className={`showcase-tab-btn ${activeShowcaseId === 'all' ? 'active' : ''}`}
                onClick={() => setActiveShowcaseId('all')}
              >
                <Layers size={13} />
                <span>ALL MODULES ({showcases.length})</span>
              </button>

              {showcases.map((showcase, idx) => (
                <button
                  key={showcase.id}
                  type="button"
                  role="tab"
                  aria-selected={activeShowcaseId === showcase.id}
                  className={`showcase-tab-btn ${activeShowcaseId === showcase.id ? 'active' : ''}`}
                  onClick={() => setActiveShowcaseId(showcase.id)}
                >
                  <span className="showcase-tab-num">0{idx + 1}</span>
                  <span>{showcase.title}</span>
                  <span
                    className={`showcase-tab-count ${showcase.photoCount > 0 ? 'is-live' : 'is-ready'}`}
                  >
                    {showcase.photoCount > 0
                      ? `${showcase.photoCount}`
                      : showcase.slotCount > 0
                        ? 'READY'
                        : 'INFO'}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className={isMultiShowcase ? 'showcases-stack' : ''}>
            {visibleShowcases.map((showcase) => {
              const originalIndex = showcases.findIndex((s) => s.id === showcase.id);
              const { browserSlides, roleViews } = showcase;
              const hasRoleViews = Array.isArray(roleViews) && roleViews.length > 0;
              const activeRoleId = hasRoleViews
                ? roleSelections[showcase.id] || roleViews[0].id
                : null;
              const activeRole = hasRoleViews
                ? roleViews.find((rv) => rv.id === activeRoleId) || roleViews[0]
                : null;
              const mobileSlides = activeRole ? activeRole.mobileSlides : showcase.mobileSlides;
              const hasRealMobile = activeRole ? activeRole.hasRealMobile : showcase.hasRealMobile;
              const mobileBoxStyle = activeRole?.boxTheme
                ? {
                  '--role-box-bg': activeRole.boxTheme.boxBg,
                  '--role-header-bg': activeRole.boxTheme.headerBg,
                  '--role-accent': activeRole.boxTheme.accent,
                  '--role-accent-rgb': activeRole.boxTheme.accentRgb,
                  '--role-border': activeRole.boxTheme.borderColor,
                  '--role-bezel-bg': activeRole.boxTheme.bezelBg,
                  '--role-tag-color': activeRole.boxTheme.tagColor
                }
                : undefined;

              const activeDesktopIdx = desktopIndices[showcase.id] || 0;
              const activeBrowserSlide = browserSlides[activeDesktopIdx] || browserSlides[0] || null;
              const mobileGridClass =
                mobileSlides.length === 4
                  ? 'mobile-triptych-stage--quad'
                  : mobileSlides.length === 2
                    ? 'mobile-triptych-stage--duo'
                    : '';

              const isThemeActive = isMultiShowcase && resolvedThemeShowcaseId === showcase.id;

              return (
                <div
                  key={showcase.id}
                  ref={(el) => {
                    if (el) showcaseRefs.current[showcase.id] = el;
                    else delete showcaseRefs.current[showcase.id];
                  }}
                  className={
                    isMultiShowcase
                      ? `showcase-module ${isThemeActive ? 'is-theme-active' : ''}`
                      : ''
                  }
                >
                  {isMultiShowcase && (
                    <div className="showcase-module-header pcb-corners">
                      <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
                      <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
                      <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
                      <span className="pcb-corner pcb-corner-br" aria-hidden="true" />

                      <div className="showcase-module-top">
                        <div className="showcase-module-meta">
                          <span className="showcase-module-index">MODULE 0{originalIndex + 1}</span>
                          {showcase.badge && (
                            <span className="showcase-module-badge">{showcase.badge}</span>
                          )}
                        </div>
                        <span
                          className={`showcase-status-pill ${showcase.photoCount > 0 || showcase.statusLabel ? 'is-live' : ''}`}
                        >
                          {showcase.photoCount > 0
                            ? `${showcase.photoCount} PHOTO${showcase.photoCount > 1 ? 'S' : ''} LIVE`
                            : showcase.statusLabel
                              ? showcase.statusLabel
                              : `${showcase.slotCount} SLOTS READY`}
                        </span>
                      </div>

                      <div className="showcase-module-body">
                        <div>
                          <h3 className="showcase-module-title">{showcase.title}</h3>
                          {showcase.subtitle && (
                            <p className="showcase-module-subtitle">{showcase.subtitle}</p>
                          )}
                          {showcase.description && (
                            <p className="showcase-module-desc">{showcase.description}</p>
                          )}
                        </div>

                        {showcase.links?.demo && (
                          <a
                            href={showcase.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary showcase-module-link"
                          >
                            {showcase.links.demoLabel || 'Live Site'} <ExternalLink size={13} />
                          </a>
                        )}
                      </div>

                      {showcase.note && (
                        <div className="showcase-module-note" role="note">
                          <span className="showcase-note-dot" aria-hidden="true" />
                          <span>{showcase.note}</span>
                        </div>
                      )}

                      {showcase.tech?.length > 0 && (
                        <div className="showcase-module-tech">
                          {showcase.tech.map((tag) => (
                            <span key={tag} className="project-tech-chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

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
                            {showcase.id}.preview // {activeBrowserSlide.item.tag || 'VIEW'} ({activeDesktopIdx + 1}/{browserSlides.length})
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
                          <span className="slot-stage-tag">
                            {activeBrowserSlide.item.tag || 'DESKTOP VIEW'}
                          </span>
                          <h3 className="slot-stage-title">{activeBrowserSlide.item.label}</h3>
                          <p className="slot-stage-hint">{activeBrowserSlide.item.hint}</p>
                        </div>
                      )}

                      <div className="browser-caption-bar">
                        <div className="browser-caption-text">
                          <h3>
                            {activeBrowserSlide.isSlot
                              ? activeBrowserSlide.item.label
                              : activeBrowserSlide.item.title}
                          </h3>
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
                                setShowcaseDesktopIdx(
                                  showcase.id,
                                  (prev, count) => (prev === 0 ? count - 1 : prev - 1),
                                  browserSlides.length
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
                                setShowcaseDesktopIdx(
                                  showcase.id,
                                  (prev, count) => (prev === count - 1 ? 0 : prev + 1),
                                  browserSlides.length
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
                              onClick={() =>
                                setShowcaseDesktopIdx(showcase.id, idx, browserSlides.length)
                              }
                            >
                              <div className="browser-thumb-index">
                                {isSlot ? <ImageIcon size={13} /> : <Monitor size={13} />}
                                <span>0{idx + 1}</span>
                              </div>
                              <div className="browser-thumb-meta">
                                <span className="browser-thumb-title">
                                  {isSlot ? item.label : item.title}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Unified Mobile Showcase Box */}
                  {mobileSlides.length > 0 && (
                    <div
                      className={`mobile-showcase-box pcb-corners ${activeRole ? 'mobile-showcase-box--role-themed' : ''}`}
                      style={mobileBoxStyle}
                    >
                      <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
                      <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
                      <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
                      <span className="pcb-corner pcb-corner-br" aria-hidden="true" />

                      <div className="mobile-showcase-header">
                        <div className="mobile-header-title">
                          <Smartphone size={15} className="mobile-header-icon" />
                          <span>
                            {activeRole ? activeRole.badge : 'MOBILE RESPONSIVE SUITE'} // {mobileSlides.length} VIEWS
                          </span>
                        </div>
                        <span className="mobile-header-hint">
                          {hasRealMobile ? 'CLICK ANY DEVICE TO EXPAND' : 'MOBILE SCREEN SLOTS READY'}
                        </span>
                      </div>

                      {hasRoleViews && (
                        <div className="role-switcher-bar" role="tablist" aria-label="Select app role screens">
                          {roleViews.map((rv) => {
                            const isSelected = rv.id === activeRole.id;
                            return (
                              <button
                                key={rv.id}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                className={`role-tab-btn ${isSelected ? 'active' : ''}`}
                                onClick={() =>
                                  setRoleSelections((prev) => ({ ...prev, [showcase.id]: rv.id }))
                                }
                              >
                                <span
                                  className="role-swatch-dot"
                                  style={{ backgroundColor: rv.boxTheme?.accent || 'var(--olive-signal)' }}
                                  aria-hidden="true"
                                />
                                <span>{rv.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <div className={`mobile-triptych-stage ${mobileGridClass}`}>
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
                                <span className="phone-tag">
                                  {item.tag || `MOBILE 0${mIdx + 1}`}
                                </span>
                                <span className="phone-title">
                                  {isSlot ? item.label : item.title}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Engineering Deliverables */}
        <section className="project-details-section">
          <div className="project-section-head">
            <span className="eyebrow">02 // SYSTEM BREAKDOWN</span>
            <h2 className="project-section-title">
              {project.breakdownTitle || 'Key Contributions & Deliverables'}
            </h2>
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

        {/* Documentation & Group Artifacts */}
        {project.documentation && (
          <section className="project-docs-section">
            <div className="project-section-head">
              <span className="eyebrow">
                {project.documentation.eyebrow || '03 // DOCUMENTATION & DELIVERABLES'}
              </span>
              <h2 className="project-section-title">
                {project.documentation.title || 'Project Documentation'}
              </h2>
              {project.documentation.description && (
                <p className="project-section-desc">{project.documentation.description}</p>
              )}
              {project.documentation.groupNote && (
                <div className="showcase-module-note docs-group-banner" role="note">
                  <Users size={15} className="docs-group-icon" />
                  <span>{project.documentation.groupNote}</span>
                </div>
              )}
            </div>

            {project.documentation.files?.length > 0 && (
              <div className="doc-cards-grid">
                {project.documentation.files.map((doc, idx) => (
                  <div key={idx} className="doc-card pcb-corners">
                    <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-br" aria-hidden="true" />

                    <div className="doc-card-meta">
                      <span className="doc-card-tag">{doc.tag}</span>
                      {doc.credit && <span className="doc-group-pill">{doc.credit}</span>}
                    </div>
                    <h3 className="doc-card-title">{doc.title}</h3>
                    <p className="doc-card-desc">{doc.description}</p>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary doc-card-btn"
                    >
                      {doc.actionLabel || 'Open Document'} <ExternalLink size={13} />
                    </a>
                  </div>
                ))}
              </div>
            )}

            {project.documentation.slots?.length > 0 && (
              <div className="doc-slots-grid">
                {project.documentation.slots.map((slot, idx) => (
                  <div key={idx} className="doc-slot-card">
                    <div className="doc-slot-top">
                      <span className="doc-card-tag">{slot.tag}</span>
                      {slot.credit && <span className="doc-group-pill">{slot.credit}</span>}
                    </div>
                    <div className="doc-slot-body">
                      <FileText size={20} className="doc-slot-icon" />
                      <h3 className="doc-slot-title">{slot.title}</h3>
                      <p className="doc-slot-hint">{slot.hint}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Next / Previous Project Navigation */}
          {!project.hideFromWork && (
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
        )}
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
                IMAGE {lightboxIndex + 1} / {allGalleryItems.length}
                {activeLightboxItem.showcaseTitle ? ` // ${activeLightboxItem.showcaseTitle.toUpperCase()}` : ''}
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
              {allGalleryItems.length > 1 && (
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

              {allGalleryItems.length > 1 && (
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
