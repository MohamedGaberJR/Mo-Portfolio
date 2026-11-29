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
import { projects } from './data/projects';

function parseProjectPath(pathname) {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState('hero');
  const [showSplash, setShowSplash] = useState(() => {
    if (parseProjectPath(window.location.pathname)) return false;
    try {
      return !window.sessionStorage.getItem('mmg_booted');
    } catch {
      return true;
    }
  });
  const [transitionState, setTransitionState] = useState(null);
  const spotlightRef = useRef(null);
  const transitionTimersRef = useRef([]);
  const pendingScrollYRef = useRef(null);

  const projectId = parseProjectPath(currentPath);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-mg-trade', 'theme-pdpl-game');
    if (projectId === 'mg-trade') {
      root.classList.add('theme-mg-trade');
    } else if (projectId === 'pdpl-game') {
      root.classList.add('theme-pdpl-game');
    }
    return () => root.classList.remove('theme-mg-trade', 'theme-pdpl-game');
  }, [projectId]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let rafId = 0;
    let latestX = -1000;
    let latestY = -1000;
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    const handleMouseMove = (e) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (spotlightRef.current) {
          spotlightRef.current.style.transform = `translate3d(${latestX}px, ${latestY}px, 0)`;
        }
      });
    };

    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const handlePopState = (e) => {
      pendingScrollYRef.current = typeof e.state?.scrollY === 'number' ? e.state.scrollY : 0;
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      if (!isTouchDevice) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      transitionTimersRef.current.forEach((t) => window.clearTimeout(t));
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
    const target = `/projects/${encodeURIComponent(id)}`;
    if (window.location.pathname === target) return;

    const proj = projects.find((p) => p.id === id);
    const savedY = window.scrollY;
    runRouteTransition(
      {
        eyebrow: 'BUS_SWITCH // LOADING MODULE',
        label: proj ? proj.title : id.toUpperCase(),
        sublabel: proj ? `MOUNTING ${proj.badge || 'PROJECT GALLERY'}` : 'MOUNTING GALLERY...',
        theme: id === 'mg-trade' || id === 'pdpl-game' ? id : null
      },
      () => {
        window.history.replaceState({ ...(window.history.state || {}), scrollY: savedY }, '');
        window.history.pushState({ scrollY: 0 }, '', target);
        setCurrentPath(target);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    );
  }, [runRouteTransition]);

  const navigateHome = useCallback((scrollToWork = false) => {
    if (window.location.pathname !== '/') {
      runRouteTransition(
        {
          eyebrow: 'BUS_SWITCH // RETURNING HOME',
          label: 'Portfolio Board',
          sublabel: scrollToWork ? 'RESTORING PROJECTS SECTION' : 'RESTORING MAIN INTERFACE'
        },
        () => {
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
          if (scrollToWork) {
            setTimeout(() => {
              const el = document.getElementById('work');
              if (el) el.scrollIntoView({ behavior: 'auto' });
            }, 30);
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }
      );
    } else if (scrollToWork) {
      const el = document.getElementById('work');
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
          <Nav
            activeSection={activeSection}
            isProjectView={Boolean(projectId)}
            onNavigateSection={navigateToSection}
            onGoHome={() => navigateHome(false)}
          />

          {projectId ? (
            <ProjectPage
              projectId={projectId}
              onBack={() => navigateHome(true)}
              onNavigateProject={navigateToProject}
            />
          ) : (
            <div className="pcb-board-wrapper" style={{ position: 'relative', width: '100%' }}>
              <CircuitTrace />
              <Hero />
              <About />
              <Experience onNavigateProject={navigateToProject} />
              <Work onNavigateProject={navigateToProject} />
              <SkillsGrid />
              <Contact />
            </div>
          )}

          <div className="grid-spotlight" ref={spotlightRef} aria-hidden="true" />
          <RouteTransition transitionState={transitionState} />
        </>
      )}
    </>
  );
}

export default App;
