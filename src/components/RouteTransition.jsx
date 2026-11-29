import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './RouteTransition.css';

function MatrixRainCanvas({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMgTrade = theme === 'mg-trade';
    const isPdpl = theme === 'pdpl-game';
    const bgFade = isMgTrade
      ? 'rgba(4, 11, 24, 0.14)'
      : isPdpl
        ? 'rgba(4, 18, 43, 0.14)'
        : 'rgba(2, 3, 2, 0.12)';
    const brightColor = isMgTrade ? '#f7c95c' : isPdpl ? '#ffffff' : '#a8c24c';
    const midColor = isMgTrade
      ? 'rgba(229, 173, 50, 0.48)'
      : isPdpl
        ? 'rgba(56, 189, 248, 0.52)'
        : 'rgba(140, 166, 58, 0.42)';
    const accentColor = isMgTrade
      ? 'rgba(184, 40, 53, 0.55)'
      : isPdpl
        ? 'rgba(26, 102, 232, 0.65)'
        : midColor;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const fontSize = 14;
    const colSpacing = 32;
    const columns = Math.ceil(width / colSpacing);
    const drops = Array.from({ length: columns }, () => Math.random() * -30);
    const speeds = Array.from({ length: columns }, () => 0.65 + Math.random() * 0.65);

    const chars = [
      '0', '1', 'A', 'B', 'C', 'D', 'E', 'F',
      'X', 'Y', 'M', 'G', '0x', 'FF', '1A', 'C4', '7F'
    ];

    let lastTime = 0;
    const frameInterval = 42;

    const draw = (now = 0) => {
      animationFrameId = window.requestAnimationFrame(draw);
      if (now - lastTime < frameInterval) return;
      lastTime = now;

      ctx.fillStyle = bgFade;
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px "IBM Plex Mono", monospace`;

      for (let i = 0; i < columns; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const roll = Math.random();
        if (roll > 0.92) {
          ctx.fillStyle = brightColor;
        } else if ((isMgTrade || isPdpl) && roll < 0.25) {
          ctx.fillStyle = accentColor;
        } else {
          ctx.fillStyle = midColor;
        }

        const x = i * colSpacing;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.97) {
          drops[i] = 0;
        }
        drops[i] += speeds[i];
      }
    };

    animationFrameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="route-transition-canvas" aria-hidden="true" />;
}

export default function RouteTransition({ transitionState }) {
  const isMgTrade = transitionState?.theme === 'mg-trade';
  const isPdpl = transitionState?.theme === 'pdpl-game';
  const themeClass = isMgTrade
    ? 'route-transition-overlay--mg-trade'
    : isPdpl
      ? 'route-transition-overlay--pdpl-game'
      : '';

  return (
    <AnimatePresence>
      {transitionState && (
        <motion.div
          key={transitionState.key}
          className={`route-transition-overlay ${themeClass}`}
          aria-hidden="true"
          initial={{ y: '-100%' }}
          animate={{ y: '0%' }}
          exit={{ opacity: 0 }}
          transition={{
            y: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.35, ease: 'easeOut' }
          }}
        >
          <MatrixRainCanvas theme={transitionState.theme} />

          <motion.div
            className="route-transition-center"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="rt-center-eyebrow">{transitionState.eyebrow}</span>
            <h2 className="rt-center-title">{transitionState.label}</h2>
            <span className="rt-center-sub">{transitionState.sublabel}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
