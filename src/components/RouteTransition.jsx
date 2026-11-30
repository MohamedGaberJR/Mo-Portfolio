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

    const isCarkit = theme === 'carkit';
    const isMgTrade = theme === 'mg-trade';
    const isPdpl = theme === 'pdpl-game';
    const isCib = theme === 'cib-certificate';
    const bgFade = isCarkit
      ? 'rgba(11, 2, 23, 0.14)'
      : isMgTrade
        ? 'rgba(4, 11, 24, 0.14)'
        : isPdpl
          ? 'rgba(4, 18, 43, 0.14)'
          : isCib
      ? 'rgba(4, 17, 41, 0.14)'
      : 'rgba(2, 3, 2, 0.12)';
    const brightColor = isCarkit
      ? '#cd42a8'
      : isMgTrade
        ? '#f7c95c'
        : isPdpl
          ? '#7dd3fc'
          : isCib
      ? '#f0d799'
      : '#a8c24c';
    const midColor = isCarkit
      ? 'rgba(205, 66, 168, 0.52)'
      : isMgTrade
        ? 'rgba(229, 173, 50, 0.48)'
        : isPdpl
          ? 'rgba(56, 189, 248, 0.52)'
          : isCib
      ? 'rgba(212, 175, 100, 0.5)'
      : 'rgba(140, 166, 58, 0.42)';
    const accentColor = isCarkit
      ? 'rgba(140, 43, 119, 0.6)'
      : isMgTrade
        ? 'rgba(184, 40, 53, 0.55)'
        : isPdpl
          ? 'rgba(26, 102, 232, 0.65)'
          : isCib
      ? 'rgba(26, 75, 156, 0.62)'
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
        } else if ((isCarkit || isMgTrade || isPdpl || isCib) && roll < 0.25) {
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
  const isCarkit = transitionState?.theme === 'carkit';
  const isMgTrade = transitionState?.theme === 'mg-trade';
  const isPdpl = transitionState?.theme === 'pdpl-game';
  const isCib = transitionState?.theme === 'cib-certificate';
  const themeClass = isCarkit
    ? 'route-transition-overlay--carkit'
    : isMgTrade
      ? 'route-transition-overlay--mg-trade'
      : isPdpl
        ? 'route-transition-overlay--pdpl-game'
        : isCib
    ? 'route-transition-overlay--cib-certificate'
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

          {isCarkit && (
            <svg
              className="rt-carkit-drift-layer"
              viewBox="0 0 1200 700"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="rt-ck-skid" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#CD42A8" stopOpacity="0" />
                  <stop offset="50%" stopColor="#CD42A8" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#E8DDF7" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* Sweeping twin drift skid marks */}
              <motion.path
                d="M -40 620 C 160 540, 260 390, 185 240 C 130 130, 220 40, 320 -20"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.55 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M -18 640 C 185 560, 285 408, 210 258 C 155 148, 245 58, 345 -2"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="16 10"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.42 }}
                transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              />

              <motion.path
                d="M 1240 640 C 1030 560, 940 410, 1015 260 C 1070 150, 980 60, 880 0"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.55 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 1218 660 C 1005 580, 915 428, 990 278 C 1045 168, 955 78, 855 18"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="16 10"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.42 }}
                transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Left diamond drift warning road sign */}
              <g transform="translate(150, 320)" className="rt-drift-sign">
                <rect
                  x="0"
                  y="0"
                  width="36"
                  height="36"
                  rx="4"
                  transform="rotate(45 18 18)"
                  fill="rgba(11, 2, 23, 0.8)"
                  stroke="#CD42A8"
                  strokeWidth="2"
                />
                <path
                  d="M11 26 C15 22, 11 19, 16 16 M25 26 C21 22, 25 19, 20 16"
                  fill="none"
                  stroke="#E8DDF7"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path d="M11 13 L15 10.5 L21 11 L24 13.5 L23 15.5 L11 15.5 Z" fill="#CD42A8" />
              </g>

              {/* Right chevron turn signs */}
              <g className="rt-drift-chevrons" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="990" y="324" width="52" height="32" rx="5" fill="rgba(11, 2, 23, 0.8)" stroke="#CD42A8" strokeWidth="1.8" />
                <path d="M1004 332 L1014 340 L1004 348 M1020 332 L1030 340 L1020 348" stroke="#E8DDF7" strokeWidth="2.2" />
                <rect x="1054" y="344" width="52" height="32" rx="5" fill="rgba(11, 2, 23, 0.8)" stroke="#CD42A8" strokeWidth="1.8" />
                <path d="M1068 352 L1078 360 L1068 368 M1084 352 L1094 360 L1084 368" stroke="#E8DDF7" strokeWidth="2.2" />
              </g>
            </svg>
          )}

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
            {isCarkit && (
              <div className="rt-carkit-chevrons" aria-hidden="true">
                <span>&gt;&gt;&gt;</span>
                <span>DRIFTING TO CARKIT</span>
                <span>&gt;&gt;&gt;</span>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
