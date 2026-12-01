import React from 'react';

export function TireTreadTrack({
  lugs,
  color = '#CD42A8',
  className = '',
  clipPath
}) {
  return (
    <g className={className} clipPath={clipPath}>
      {lugs.map((lug) => (
        <g key={lug.index} opacity={lug.opacity}>
          <polygon points={lug.leftLug} fill={color} />
          <polygon points={lug.rightLug} fill={color} />
        </g>
      ))}
    </g>
  );
}

export function DriftDiamondSign({ x = 0, y = 0, scale = 1, className = 'ck-luxury-sign' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className={className}>
      {/* Luxury beveled obsidian-glass warning diamond */}
      <rect
        x="12"
        y="12"
        width="76"
        height="76"
        rx="11"
        transform="rotate(45 50 50)"
        fill="rgba(11, 2, 23, 0.92)"
        stroke="#CD42A8"
        strokeWidth="2"
      />
      <rect
        x="18"
        y="18"
        width="64"
        height="64"
        rx="7"
        transform="rotate(45 50 50)"
        fill="none"
        stroke="rgba(232, 221, 247, 0.3)"
        strokeWidth="1"
      />

      {/* Sleek fastback GT coupe drifting */}
      <g transform="translate(26, 24) rotate(-9 24 14)">
        <path d="M 3 11 L 9 10.5 L 11 14 L 5 14 Z" fill="#E8DDF7" opacity="0.92" />
        <path
          d="M 5 18 Q 7 12.2, 15 11 L 24 7.5 Q 32.5 7.5, 38.5 11.5 L 44.5 13.5 Q 47.5 14.5, 46.8 18.2 L 5 18.2 Z"
          fill="#CD42A8"
        />
        <path d="M 18 11.5 L 24.8 8.7 L 31.8 8.9 L 36 11.8 Z" fill="#0B0217" />
        <line x1="6.5" y1="14.5" x2="12.5" y2="14.2" stroke="#E8DDF7" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="13.5" cy="18.6" r="3.4" fill="#0B0217" stroke="#E8DDF7" strokeWidth="1.3" />
        <circle cx="37.5" cy="18.6" r="3.4" fill="#0B0217" stroke="#E8DDF7" strokeWidth="1.3" />
      </g>

      {/* Smooth intertwined drift trails */}
      <path
        d="M 34 73 C 42 64, 32 56, 46 48 M 64 73 C 56 64, 66 56, 52 48"
        fill="none"
        stroke="#E8DDF7"
        strokeWidth="2.3"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M 39 73 C 47 64, 37 56, 51 48 M 59 73 C 51 64, 61 56, 47 48"
        fill="none"
        stroke="#CD42A8"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

export function ApexChevronBoard({
  x = 0,
  y = 0,
  direction = 'right',
  scale = 1,
  className = 'ck-luxury-board'
}) {
  const isLeft = direction === 'left';
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className={className}>
      <rect
        x="0"
        y="0"
        width="104"
        height="48"
        rx="7"
        fill="rgba(11, 2, 23, 0.92)"
        stroke="#CD42A8"
        strokeWidth="1.8"
      />
      <rect
        x="3.5"
        y="3.5"
        width="97"
        height="41"
        rx="4.5"
        fill="none"
        stroke="rgba(232, 221, 247, 0.24)"
        strokeWidth="0.9"
      />

      {/* Crisp static gradient chevrons — zero strobe/flicker */}
      <g transform={isLeft ? 'translate(104, 0) scale(-1, 1)' : undefined}>
        <polygon points="16,10 26,10 38,24 26,38 16,38 28,24" fill="#E8DDF7" opacity="0.45" />
        <polygon points="39,10 49,10 61,24 49,38 39,38 51,24" fill="#CD42A8" opacity="0.78" />
        <polygon points="62,10 72,10 84,24 72,38 62,38 74,24" fill="#E8DDF7" opacity="0.96" />
      </g>

      <line x1="22" y1="48" x2="22" y2="74" stroke="rgba(232, 221, 247, 0.25)" strokeWidth="1.5" />
      <line x1="82" y1="48" x2="82" y2="74" stroke="rgba(232, 221, 247, 0.25)" strokeWidth="1.5" />
    </g>
  );
}

export function ApexTelemetryDial({ x = 0, y = 0, scale = 1, label = 'APEX // T1', angleLabel = '38°' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className="ck-telemetry-dial">
      <circle cx="52" cy="52" r="46" fill="rgba(11, 2, 23, 0.65)" stroke="rgba(232, 221, 247, 0.14)" strokeWidth="1" />
      <path
        d="M 16 78 A 44 44 0 1 1 88 78"
        fill="none"
        stroke="rgba(205, 66, 168, 0.42)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 18 76 A 42 42 0 0 1 64 12"
        fill="none"
        stroke="#CD42A8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line x1="52" y1="52" x2="80" y2="27" stroke="#E8DDF7" strokeWidth="1.5" strokeLinecap="round" opacity="0.88" />
      <circle cx="52" cy="52" r="3" fill="#CD42A8" stroke="#E8DDF7" strokeWidth="1" />
      <text
        x="52"
        y="76"
        textAnchor="middle"
        fill="#E8DDF7"
        fontSize="8.5"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        letterSpacing="1.4"
      >
        {angleLabel}
      </text>
      <text
        x="52"
        y="88"
        textAnchor="middle"
        fill="#CD42A8"
        fontSize="6.5"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="1.2"
      >
        {label}
      </text>
    </g>
  );
}
