import React, { useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { buildChevronTireTrack } from '../utils/carkitDriftGeometry';
import {
  TireTreadTrack,
  DriftDiamondSign,
  ApexChevronBoard,
  ApexTelemetryDial
} from './CarKitDriftArtwork';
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

  const carkitRtTracks = useMemo(() => ({
    leftMain: buildChevronTireTrack({
      p0: { x: -45, y: 690 },
      p1: { x: 145, y: 560 },
      p2: { x: 240, y: 365 },
      p3: { x: 265, y: -35 },
      steps: 24,
      halfWidth: 24,
      centerGap: 3.6,
      lugLength: 24,
      chevronSweep: 13.5,
      peakOpacity: 0.82
    }),
    rightMain: buildChevronTireTrack({
      p0: { x: 1245, y: 695 },
      p1: { x: 1055, y: 565 },
      p2: { x: 960, y: 370 },
      p3: { x: 935, y: -30 },
      steps: 24,
      halfWidth: 24,
      centerGap: 3.6,
      lugLength: 24,
      chevronSweep: 13.5,
      peakOpacity: 0.82
    })
  }), []);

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
                <radialGradient id="rt-ck-smoke" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#CD42A8" stopOpacity="0.28" />
                  <stop offset="65%" stopColor="#E8DDF7" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#0B0217" stopOpacity="0" />
                </radialGradient>
                <clipPath id="rt-track-reveal">
                  <motion.rect
                    x="0"
                    width="1200"
                    initial={{ y: 700, height: 0 }}
                    animate={{ y: 0, height: 700 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />
                </clipPath>
              </defs>

              {/* Ambient tire-smoke glow along corners */}
              <circle cx="205" cy="365" r="135" fill="url(#rt-ck-smoke)" />
              <circle cx="995" cy="340" r="135" fill="url(#rt-ck-smoke)" />

              {/* Single silky-smooth SVG curtain reveal — zero overlapping curb pills */}
              <g clipPath="url(#rt-track-reveal)">
                <TireTreadTrack lugs={carkitRtTracks.leftMain} color="#CD42A8" />
                <TireTreadTrack lugs={carkitRtTracks.rightMain} color="#CD42A8" />
              </g>

              {/* Left luxury Diamond GT Drift Warning Sign & Slip Telemetry */}
              <motion.g
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              >
                <DriftDiamondSign x={64} y={248} scale={0.96} className="rt-drift-sign" />
                <ApexTelemetryDial x={66} y={376} scale={0.88} label="DRIFT // LOCK" angleLabel="42°" />
              </motion.g>

              {/* Right Night-Circuit LED Apex Chevron Boards */}
              <motion.g
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <ApexChevronBoard x={992} y={246} direction="right" scale={0.95} className="rt-drift-chevrons" />
                <ApexChevronBoard x={1044} y={334} direction="right" scale={0.95} className="rt-drift-chevrons" />
              </motion.g>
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
