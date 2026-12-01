/**
 * Smoothly slides the viewport to a target Y offset or section element using cubic ease-in-out.
 * Returns a cancel callback that stops any active scroll and clears listeners.
 */
export function smoothScrollTo(targetOrY, duration = 1400, offset = 24) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let targetY = 0;
  if (typeof targetOrY === 'number') {
    targetY = Math.max(0, targetOrY);
  } else if (typeof targetOrY === 'string') {
    const el = document.getElementById(targetOrY);
    if (!el) return () => {};
    targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  } else {
    return () => {};
  }

  if (prefersReduced) {
    window.scrollTo({ top: targetY, behavior: 'auto' });
    return () => {};
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return () => {};

  let rafId = 0;
  const startTime = performance.now();

  const stop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
  };

  window.addEventListener('wheel', stop, { passive: true, once: true });
  window.addEventListener('touchstart', stop, { passive: true, once: true });

  const step = (now) => {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo({ top: startY + distance * eased, behavior: 'auto' });

    if (t < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      stop();
    }
  };

  rafId = window.requestAnimationFrame(step);
  return stop;
}

