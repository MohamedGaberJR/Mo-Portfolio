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
                  <stop offset="40%" stopColor="#CD42A8" stopOpacity="0.8" />
                  <stop offset="85%" stopColor="#E8DDF7" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#CD42A8" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="rt-ck-smoke" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#CD42A8" stopOpacity="0.32" />
                  <stop offset="65%" stopColor="#E8DDF7" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#0B0217" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Ambient tire-smoke glow along corners */}
              <circle cx="205" cy="365" r="120" fill="url(#rt-ck-smoke)" />
              <circle cx="995" cy="340" r="120" fill="url(#rt-ck-smoke)" />

              {/* Sweeping twin drift skid marks + tread tracks */}
              <motion.path
                d="M -40 620 C 160 540, 260 390, 185 240 C 130 130, 220 40, 320 -20"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.65 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M -14 642 C 188 562, 288 410, 212 260 C 157 150, 247 60, 347 0"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.45 }}
                transition={{ duration: 0.9, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M -27 631 C 174 551, 274 400, 198 250 C 143 140, 233 50, 333 -10"
                fill="none"
                stroke="rgba(232, 221, 247, 0.45)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="5 14"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              />

              <motion.path
                d="M 1240 640 C 1030 560, 940 410, 1015 260 C 1070 150, 980 60, 880 0"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.65 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 1214 662 C 1002 582, 912 430, 988 280 C 1043 170, 953 80, 853 20"
                fill="none"
                stroke="url(#rt-ck-skid)"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.45 }}
                transition={{ duration: 0.9, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 1227 651 C 1016 571, 926 420, 1001 270 C 1056 160, 966 70, 866 10"
                fill="none"
                stroke="rgba(232, 221, 247, 0.45)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="5 14"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Apex rumble curbs on inner curves */}
              <g className="rt-drift-curbs" strokeLinecap="round">
                <path d="M 232 392 L 245 384 M 224 358 L 238 350 M 212 324 L 226 317" stroke="#CD42A8" strokeWidth="4.5" opacity="0.65" />
                <path d="M 228 375 L 242 367 M 218 341 L 232 334" stroke="#E8DDF7" strokeWidth="4" opacity="0.5" />

                <path d="M 968 398 L 955 390 M 976 364 L 962 356 M 988 330 L 974 323" stroke="#CD42A8" strokeWidth="4.5" opacity="0.65" />
                <path d="M 972 381 L 958 373 M 982 347 L 968 340" stroke="#E8DDF7" strokeWidth="4" opacity="0.5" />
              </g>

              {/* Left diamond drift warning road sign */}
              <g transform="translate(88, 290)" className="rt-drift-sign">
                <rect
                  x="10"
                  y="10"
                  width="64"
                  height="64"
                  rx="8"
                  transform="rotate(45 42 42)"
                  fill="rgba(11, 2, 23, 0.88)"
                  stroke="#CD42A8"
                  strokeWidth="2.2"
                />
                <rect
                  x="16"
                  y="16"
                  width="52"
                  height="52"
                  rx="5"
                  transform="rotate(45 42 42)"
                  fill="none"
                  stroke="rgba(232, 221, 247, 0.28)"
                  strokeWidth="1.1"
                />
                <g transform="translate(22, 21) rotate(-8 20 12)">
                  <path
                    d="M 4 15 Q 6 9.5, 13 8.5 L 21 5.5 Q 28 5.5, 32.5 9 L 37 11 Q 40 12, 39.5 15.5 L 4 15.5 Z"
                    fill="#CD42A8"
                  />
                  <path d="M 16 9 L 21.5 6.5 L 27.5 6.8 L 31 9 Z" fill="#0B0217" />
                  <circle cx="11.5" cy="15.8" r="2.8" fill="#0B0217" stroke="#E8DDF7" strokeWidth="1.2" />
                  <circle cx="31.5" cy="15.8" r="2.8" fill="#0B0217" stroke="#E8DDF7" strokeWidth="1.2" />
                </g>
                <path
                  d="M 29 62 C 36 55, 28 48, 39 42 M 53 62 C 46 55, 54 48, 43 42"
                  fill="none"
                  stroke="#E8DDF7"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </g>

              {/* Right framed chevron turn signs with sequential chase */}
              <g className="rt-drift-chevrons" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <g transform="translate(996, 294)">
                  <rect x="0" y="0" width="76" height="40" rx="6" fill="rgba(11, 2, 23, 0.88)" stroke="#CD42A8" strokeWidth="2" />
                  <path d="M 16 10 L 28 20 L 16 30" className="rt-chev-bar rt-chev-bar--1" />
                  <path d="M 32 10 L 44 20 L 32 30" className="rt-chev-bar rt-chev-bar--2" />
                  <path d="M 48 10 L 60 20 L 48 30" className="rt-chev-bar rt-chev-bar--3" />
                  <line x1="38" y1="40" x2="38" y2="68" stroke="rgba(232, 221, 247, 0.3)" strokeWidth="1.6" />
                </g>

                <g transform="translate(1048, 356)">
                  <rect x="0" y="0" width="76" height="40" rx="6" fill="rgba(11, 2, 23, 0.88)" stroke="#CD42A8" strokeWidth="2" />
                  <path d="M 16 10 L 28 20 L 16 30" className="rt-chev-bar rt-chev-bar--1" />
                  <path d="M 32 10 L 44 20 L 32 30" className="rt-chev-bar rt-chev-bar--2" />
                  <path d="M 48 10 L 60 20 L 48 30" className="rt-chev-bar rt-chev-bar--3" />
                  <line x1="38" y1="40" x2="38" y2="68" stroke="rgba(232, 221, 247, 0.3)" strokeWidth="1.6" />
                </g>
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
