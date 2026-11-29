import React, { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  as = 'div',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '-20px 0px -20px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as;
  const dirClass = direction && direction !== 'up' ? `reveal-${direction}` : '';

  return (
    <Tag
      ref={ref}
      className={`reveal-item ${dirClass} ${visible ? 'reveal-visible' : ''} ${className}`.trim()}
      style={delay > 0 ? { transitionDelay: `${Math.min(delay, 0.12)}s` } : undefined}
    >
      {children}
    </Tag>
  );
}
