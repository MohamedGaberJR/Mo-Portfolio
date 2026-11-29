import React, { useState, useEffect, useRef } from 'react';
import './CircuitTrace.css';

const SECTION_ORDER = ['hero', 'about', 'experience', 'work', 'skills', 'contact'];

export default function CircuitTrace({ activeSection = 'hero' }) {
  const [points, setPoints] = useState([]);
  const [pathD, setPathD] = useState('');
  const containerRef = useRef(null);

  const activeIdx = Math.max(0, SECTION_ORDER.indexOf(activeSection));

  const calculatePoints = () => {
    if (!containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const anchors = document.querySelectorAll('.trace-anchor');
    const newPoints = [];

    anchors.forEach((anchor) => {
      const rect = anchor.getBoundingClientRect();
      const id = anchor.getAttribute('data-id');
      const x = rect.left - containerRect.left + rect.width / 2;
      const y = rect.top - containerRect.top + rect.height / 2;
      newPoints.push({ id, x, y });
    });

    newPoints.sort((a, b) => a.y - b.y);
    setPoints(newPoints);
  };

  useEffect(() => {
    let rafId = 0;
    let lastWidth = window.innerWidth;
    let lastHeight = document.body.scrollHeight;

    const scheduleCalculate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        calculatePoints();
      });
    };

    const timer = setTimeout(scheduleCalculate, 120);

    const handleResize = () => {
      if (window.innerWidth !== lastWidth || document.body.scrollHeight !== lastHeight) {
        lastWidth = window.innerWidth;
        lastHeight = document.body.scrollHeight;
        scheduleCalculate();
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (points.length === 0) return;

    let pathStr = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;

      if (Math.abs(dx) < 8) {
        pathStr += ` L ${p2.x} ${p2.y}`;
      } else {
        const maxOffset = Math.abs(dx);
        const verticalSegment = dy - maxOffset;

        if (verticalSegment > 0) {
          const vOffset1 = p1.y + verticalSegment / 2;
          const vOffset2 = vOffset1 + maxOffset;
          pathStr += ` L ${p1.x} ${vOffset1} L ${p2.x} ${vOffset2} L ${p2.x} ${p2.y}`;
        } else {
          pathStr += ` L ${p2.x} ${p2.y}`;
        }
      }
    }

    setPathD(pathStr);
  }, [points]);

  return (
    <div className="circuit-trace-container" ref={containerRef} aria-hidden="true">
      <svg className="circuit-trace-svg" width="100%" height="100%">
        {points.length > 1 && pathD && (
          <path d={pathD} className="trace-line-bg" fill="none" />
        )}

        {points.map((pt) => {
          const isCrimsonSection = pt.id === 'experience';
          const isFeatured = pt.id === 'work';
          const ptIdx = SECTION_ORDER.indexOf(pt.id);
          const isActive = ptIdx >= 0 && ptIdx <= activeIdx;

          return (
            <g
              key={pt.id}
              className={`node-group ${isCrimsonSection ? 'crimson' : ''} ${isActive ? 'is-active' : ''}`}
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isFeatured ? 14 : 10}
                className={`node-ring ${isActive ? 'active' : 'inactive'}`}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isFeatured ? 8 : 5}
                className={`node-core ${isActive ? 'active' : 'inactive'}`}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
