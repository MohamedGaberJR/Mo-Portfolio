import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Work from './components/Work';
import SkillsGrid from './components/SkillsGrid';
import Contact from './components/Contact';
import ProjectPage from './components/ProjectPage';
import RouteTransition from './components/RouteTransition';
import CircuitTrace from './components/CircuitTrace';
import SplashScreen from './components/SplashScreen';
import ViceBackdrop from './components/ViceBackdrop';
import { projects } from './data/projects';

function parseProjectPath(pathname) {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState('hero');
  const [viceMode, setViceMode] = useState(() => {
    try {
      return window.localStorage.getItem('mmg_theme') === 'vice';
    } catch {
      return false;
    }
  });
  const [showSplash, setShowSplash] = useState(() => {
    if (parseProjectPath(window.location.pathname)) return false;
    try {
      return !window.sessionStorage.getItem('mmg_booted');
    } catch {
      return true;
    }
  });
  const [transitionState, setTransitionState] = useState(null);
  const transitionTimersRef = useRef([]);
  const viceTransitionTimerRef = useRef(0);
  const pendingScrollYRef = useRef(null);

  const projectId = parseProjectPath(currentPath);
  const isViceActive = Boolean(viceMode && !projectId && !transitionState?.toProject);

  useEffect(() => {
    try {
      window.localStorage.setItem('mmg_theme', viceMode ? 'vice' : 'default');
    } catch {
      // ignore storage restrictions
    }
  }, [viceMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (isViceActive) {
      root.setAttribute('data-theme', 'vice');
    } else {
      root.removeAttribute('data-theme');
      if (projectId || transitionState?.toProject) {
        root.removeAttribute('data-vice-transitioning');
      }
    }
  }, [isViceActive, projectId, transitionState]);

  const handleToggleViceMode = useCallback(() => {
    const root = document.documentElement;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      root.setAttribute('data-vice-transitioning', 'true');
      if (viceTransitionTimerRef.current) window.clearTimeout(viceTransitionTimerRef.current);
      viceTransitionTimerRef.current = window.setTimeout(() => {
        root.removeAttribute('data-vice-transitioning');
      }, 1300);
    }
    setViceMode((prev) => !prev);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-carkit', 'theme-mg-trade', 'theme-pdpl-game', 'theme-cib-certificate');
    if (projectId === 'carkit') {
      root.classList.add('theme-carkit');
    } else if (projectId === 'mg-trade') {
      root.classList.add('theme-mg-trade');
    } else if (projectId === 'pdpl-game') {
      root.classList.add('theme-pdpl-game');
    } else if (projectId === 'cib-certificate') {
      root.classList.add('theme-cib-certificate');
    }
    return () =>
      root.classList.remove('theme-carkit', 'theme-mg-trade', 'theme-pdpl-game', 'theme-cib-certificate');
  }, [projectId]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const handlePopState = (e) => {
      pendingScrollYRef.current = typeof e.state?.scrollY === 'number' ? e.state.scrollY : 0;
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      transitionTimersRef.current.forEach((t) => window.clearTimeout(t));
      if (viceTransitionTimerRef.current) window.clearTimeout(viceTransitionTimerRef.current);
      document.documentElement.removeAttribute('data-vice-transitioning');
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    if (showSplash || pendingScrollYRef.current === null) return;
    const targetY = pendingScrollYRef.current;
    pendingScrollYRef.current = null;

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [currentPath, showSplash]);

  useEffect(() => {
    if (showSplash || projectId) return;

    const sections = ['hero', 'about', 'experience', 'work', 'skills', 'contact'];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.05,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [showSplash, projectId]);

  const runRouteTransition = useCallback((meta, onSwitch) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    transitionTimersRef.current.forEach((t) => window.clearTimeout(t));
    transitionTimersRef.current = [];

    if (prefersReduced) {
      onSwitch();
      return;
    }

    setTransitionState({ ...meta, key: Date.now() });

    const switchTimer = window.setTimeout(() => {
      onSwitch();
    }, 550);

    const endTimer = window.setTimeout(() => {
      setTransitionState(null);
    }, 1650);

    transitionTimersRef.current = [switchTimer, endTimer];
  }, []);

  const navigateToProject = useCallback((id) => {
    const proj = projects.find((p) => p.id === id);
    if (!proj || proj.hasPage === false) return;

    const target = `/projects/${encodeURIComponent(id)}`;
    if (window.location.pathname === target) return;

    const savedY = window.scrollY;
    runRouteTransition(
      {
        toProject: true,
        eyebrow: 'BUS_SWITCH // LOADING MODULE',
        label: proj ? proj.title : id.toUpperCase(),
        sublabel: proj ? `MOUNTING ${proj.badge || 'PROJECT GALLERY'}` : 'MOUNTING GALLERY...',
        theme:
          id === 'carkit' || id === 'mg-trade' || id === 'pdpl-game' || id === 'cib-certificate'
            ? id
            : null
      },
      () => {
        window.history.replaceState({ ...(window.history.state || {}), scrollY: savedY }, '');
        window.history.pushState({ scrollY: 0 }, '', target);
        setCurrentPath(target);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    );
  }, [runRouteTransition]);

    const navigateHome = useCallback((scrollTarget = false) => {
      const targetSectionId = scrollTarget === true ? 'work' : scrollTarget || null;

      if (window.location.pathname !== '/') {
        runRouteTransition(
          {
            eyebrow: 'BUS_SWITCH // RETURNING HOME',
            label: 'Portfolio Board',
          sublabel:
              targetSectionId === 'experience'
                ? 'RESTORING EXPERIENCE SECTION'
                : targetSectionId
                  ? 'RESTORING PROJECTS SECTION'
                  : 'RESTORING MAIN INTERFACE'
          },
          () => {
            window.history.pushState({}, '', '/');
            setCurrentPath('/');
              if (targetSectionId) {
                setTimeout(() => {
                  const el = document.getElementById(targetSectionId);
                  if (el) el.scrollIntoView({ behavior: 'auto' });
                }, 30);
              } else {
                window.scrollTo({ top: 0, behavior: 'auto' });
              }
            }
      );
      } else if (targetSectionId) {
        const el = document.getElementById(targetSectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, [runRouteTransition]);

    const navigateToSection = useCallback((sectionId) => {
      if (window.location.pathname !== '/') {
        runRouteTransition(
          {
            eyebrow: 'BUS_SWITCH // ROUTING TO SECTION',
            label: sectionId.toUpperCase(),
            sublabel: 'LOADING MAIN BOARD'
          },
          () => {
            window.history.pushState({}, '', `/#${sectionId}`);
            setCurrentPath('/');
            setTimeout(() => {
              const el = document.getElementById(sectionId);
              if (el) el.scrollIntoView({ behavior: 'auto' });
            }, 30);
          }
        );
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, [runRouteTransition]);

    const handleSplashComplete = () => {
      try {
        window.sessionStorage.setItem('mmg_booted', '1');
      } catch {
        // ignore storage errors
      }
      setShowSplash(false);
      window.scrollTo(0, 0);
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    return (
      <>
        <AnimatePresence>
          {showSplash && (
            <SplashScreen
              key="splash"
              onComplete={handleSplashComplete}
            />
          )}
        </AnimatePresence>

        {!showSplash && (
          <>
            {!projectId && !transitionState?.toProject && <ViceBackdrop active={isViceActive} />}
            <Nav
              activeSection={activeSection}
              isProjectView={Boolean(projectId)}
              onNavigateSection={navigateToSection}
              onGoHome={() => navigateHome(false)}
              viceMode={viceMode}
              onToggleViceMode={handleToggleViceMode}
            />

            {projectId ? (
              <ProjectPage
                projectId={projectId}
                onBack={() => navigateHome(projectId === 'cib-certificate' ? 'experience' : 'work')}
                onNavigateProject={navigateToProject}
              />
            ) : (
              <div className="pcb-board-wrapper" style={{ position: 'relative', width: '100%' }}>
                <CircuitTrace activeSection={activeSection} />
                <Hero />
                <About onNavigateProject={navigateToProject} />
                <Experience onNavigateProject={navigateToProject} />
                <Work onNavigateProject={navigateToProject} />
                <SkillsGrid />
                <Contact />
              </div>
            )}

            <RouteTransition transitionState={transitionState} />
          </>
        )}
      </>
    );
  }

export default App;
