import React, { useEffect, useRef } from 'react';
import './ViceBackdrop.css';

/* 8-frond flat tapering silhouette canopy helper (zero strokes, solid fill) */
function PalmCrown({ cx, cy, scale = 1 }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <path d="M 0 0 C -26 -38, -74 -44, -108 -18 C -72 -26, -34 -20, -2 4 Z" />
      <path d="M 0 0 C -38 -18, -88 -8, -116 24 C -78 8, -38 4, -2 5 Z" />
      <path d="M 0 0 C -14 -46, -48 -74, -84 -70 C -48 -56, -22 -34, -1 2 Z" />
      <path d="M 0 0 C 6 -48, 38 -78, 76 -72 C 42 -58, 18 -34, 2 2 Z" />
      <path d="M 0 0 C 28 -38, 76 -42, 112 -14 C 74 -24, 36 -18, 2 4 Z" />
      <path d="M 0 0 C 38 -16, 86 -2, 114 32 C 76 12, 38 6, 2 5 Z" />
      <path d="M -2 2 C -34 10, -70 36, -86 72 C -58 46, -30 24, 0 6 Z" />
      <path d="M 2 2 C 34 12, 68 38, 84 74 C 58 46, 30 24, 0 6 Z" />
    </g>
  );
}

export default function ViceBackdrop({ active }) {
  const backdropRef = useRef(null);

  useEffect(() => {
    const el = backdropRef.current;
    if (!el || !active) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 767px)').matches
    ) {
      el.style.setProperty('--vice-scroll', '0');
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.setProperty('--vice-scroll', progress.toFixed(4));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  return (
    <div
      ref={backdropRef}
      className={`vice-backdrop ${active ? 'vice-backdrop--active' : ''}`}
      aria-hidden="true"
    >
      {/* Painterly GTA VI golden-hour dusk sky gradient */}
      <div className="vice-sky-gradient" />

      {/* Hazy warm sunset sun bloom sitting behind the tall bottom skyline */}
      <div className="vice-sun-bloom">
        <div className="vice-sun-parallax" />
      </div>

      {/* Distant tropical birds gliding on scroll */}
      <div className="vice-birds">
        <svg className="vice-birds-svg" viewBox="0 0 320 120" fill="none">
          <path d="M 38 56 Q 48 46 56 54 Q 64 46 74 56" stroke="#3B245C" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 96 34 Q 104 26 110 32 Q 116 26 124 34" stroke="#4D2F72" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 214 68 Q 222 60 228 66 Q 234 60 242 68" stroke="#4D2F72" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 258 44 Q 264 38 269 42 Q 274 38 280 44" stroke="#623C8A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Tall Bottom Vice Beach Art-Deco Buildings & Distant Towers (Multi-Layer Parallax) */}
      <div className="vice-horizon-scene">
        {/* Distant Hazy Towers Layer */}
        <svg
          className="vice-skyline-svg vice-skyline-back"
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 340 L 0 190 L 52 190 L 52 128 L 94 128 L 94 176 L 146 176 L 146 92 L 176 70 L 206 92 L 206 168 L 268 168 L 268 106 L 328 106 L 328 178 L 404 178 L 404 76 L 448 76 L 448 158 L 535 158 L 535 196 L 622 196 L 622 124 L 668 124 L 668 188 L 780 188 L 780 138 L 832 138 L 832 184 L 918 184 L 918 82 L 952 56 L 986 82 L 986 166 L 1054 166 L 1054 114 L 1112 114 L 1112 174 L 1184 174 L 1184 72 L 1236 72 L 1236 154 L 1304 154 L 1304 108 L 1362 108 L 1362 172 L 1440 172 L 1440 340 Z"
            fill="#4B2670"
            opacity="0.62"
          />
        </svg>

        {/* Tall Foreground Ocean Drive Art-Deco Skyline + Neon Hotel Signs */}
        <svg
          className="vice-skyline-svg vice-skyline-front"
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 340 L 0 210 L 38 210 L 38 156 L 68 156 L 68 136 L 86 136 L 86 122 L 96 122 L 96 136 L 118 136 L 118 218 L 174 218 L 174 146 L 238 146 L 238 206 L 312 206 L 312 162 L 372 162 L 372 222 L 490 222 L 490 236 L 770 236 L 770 210 L 856 210 L 856 158 L 898 158 L 898 130 L 916 112 L 934 130 L 934 158 L 976 158 L 976 212 L 1044 212 L 1044 144 L 1104 144 L 1104 196 L 1164 196 L 1164 126 L 1212 126 L 1212 184 L 1278 184 L 1278 154 L 1344 154 L 1344 206 L 1440 206 L 1440 340 Z"
            fill="#230F3D"
            opacity="0.94"
          />

          {/* Subtle Art-Deco hotel neon trims & glowing windows */}
          <rect x="64" y="148" width="38" height="3" rx="1.5" fill="#3CE6CA" opacity="0.72" />
          <rect x="74" y="168" width="6" height="4" fill="#FFD27D" opacity="0.6" />
          <rect x="92" y="168" width="6" height="4" fill="#FFD27D" opacity="0.45" />
          <rect x="184" y="158" width="42" height="3" rx="1.5" fill="#FF2E88" opacity="0.78" />
          <rect x="194" y="176" width="6" height="4" fill="#FFD27D" opacity="0.55" />
          <rect x="210" y="188" width="6" height="4" fill="#3CE6CA" opacity="0.48" />
          <rect x="322" y="174" width="36" height="2.5" rx="1.2" fill="#3CE6CA" opacity="0.62" />
          <rect x="900" y="140" width="32" height="3" rx="1.5" fill="#FF2E88" opacity="0.82" />
          <rect x="910" y="164" width="6" height="4" fill="#FFD27D" opacity="0.6" />
          <rect x="1054" y="156" width="38" height="3" rx="1.5" fill="#3CE6CA" opacity="0.75" />
          <rect x="1064" y="174" width="6" height="4" fill="#FFD27D" opacity="0.55" />
          <rect x="1174" y="138" width="28" height="3" rx="1.5" fill="#FFD27D" opacity="0.8" />
          <rect x="1182" y="160" width="6" height="4" fill="#FF2E88" opacity="0.65" />
          <rect x="1288" y="166" width="44" height="3" rx="1.5" fill="#3CE6CA" opacity="0.68" />
        </svg>
      </div>

      {/* Left Edge Palms: lighter-purple hazy depth palm + 2 foreground silhouettes */}
      <div className="vice-palm-cluster vice-palm-cluster--left">
        <div className="vice-palm-parallax vice-palm-parallax--left">
          <svg className="vice-palm vice-palm--depth vice-palm-sway-1" viewBox="0 0 260 440">
            <path d="M 105 440 Q 124 300 156 135 L 164 137 Q 136 304 122 440 Z" />
            <PalmCrown cx={160} cy={136} scale={0.78} />
          </svg>
          <svg className="vice-palm vice-palm--fg vice-palm-sway-2" viewBox="0 0 280 540">
            <path d="M 48 540 Q 74 345 138 128 L 149 131 Q 90 350 70 540 Z" />
            <PalmCrown cx={143} cy={130} scale={1.06} />
          </svg>
          <svg className="vice-palm vice-palm--fg-sm vice-palm-sway-3" viewBox="0 0 260 390">
            <path d="M 10 390 Q 38 275 84 148 L 93 151 Q 52 280 28 390 Z" />
            <PalmCrown cx={88} cy={150} scale={0.86} />
          </svg>
        </div>
      </div>

      {/* Right Edge Palms: lighter-purple hazy depth palm + 2 foreground silhouettes */}
      <div className="vice-palm-cluster vice-palm-cluster--right">
        <div className="vice-palm-parallax vice-palm-parallax--right">
          <svg className="vice-palm vice-palm--depth vice-palm-sway-2" viewBox="0 0 260 450">
            <path d="M 155 450 Q 136 306 102 138 L 94 140 Q 124 310 138 450 Z" />
            <PalmCrown cx={98} cy={139} scale={0.78} />
          </svg>
          <svg className="vice-palm vice-palm--fg vice-palm-sway-1" viewBox="0 0 280 560">
            <path d="M 236 560 Q 204 358 134 126 L 123 129 Q 186 362 214 560 Z" />
            <PalmCrown cx={129} cy={128} scale={1.1} />
          </svg>
          <svg className="vice-palm vice-palm--fg-sm vice-palm-sway-3" viewBox="0 0 260 410">
            <path d="M 250 410 Q 222 292 174 156 L 165 159 Q 208 296 232 410 Z" />
            <PalmCrown cx={170} cy={158} scale={0.88} />
          </svg>
        </div>
      </div>

      {/* Faint ~4% retro film grain overlay */}
      <div className="vice-grain-overlay" />
    </div>
  );
}
