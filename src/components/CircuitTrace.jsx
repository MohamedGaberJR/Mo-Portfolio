import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import './CircuitTrace.css';

function NodeCircle({ pt, smoothProgress, threshold }) {
  const isCrimsonSection = pt.id === 'experience';
  const isFeatured = pt.id === 'work';

  const inputRange = [threshold - 0.015, threshold];
  const activeOpacity = useTransform(smoothProgress, inputRange, [0, 1], { clamp: true });
  const scale = useTransform(smoothProgress, inputRange, [1, 1.05], { clamp: true });

  return (
    <motion.g
      className={`node-group ${isCrimsonSection ? 'crimson' : ''}`}
      style={{ scale }}
    >
      {/* 1. Inactive State Base */}
      <circle
        cx={pt.x}
        cy={pt.y}
        r={isFeatured ? 14 : 10}
        className="node-ring inactive"
      />
      <circle
        cx={pt.x}
        cy={pt.y}
        r={isFeatured ? 8 : 5}
        className="node-core inactive"
      />

      {/* 2. Active State Overlay (fades in as trace reaches node) */}
      <motion.g style={{ opacity: activeOpacity }}>
        <circle
          cx={pt.x}
          cy={pt.y}
          r={isFeatured ? 19 : 14}
          className="node-glow"
          pointerEvents="none"
          opacity={0.28}
        />
        <circle
          cx={pt.x}
          cy={pt.y}
          r={isFeatured ? 14 : 10}
          className="node-ring active"
        />
        <circle
          cx={pt.x}
          cy={pt.y}
          r={isFeatured ? 8 : 5}
          className="node-core active"
        />
      </motion.g>
    </motion.g>
  );
}

export default function CircuitTrace() {
  const [points, setPoints] = useState([]);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaledProgress = useTransform(scrollYProgress, [0, 0.95], [0, 1]);
  const smoothProgress = useSpring(scaledProgress, {
    damping: 30,
    stiffness: 80,
    restDelta: 0.001
  });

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

    const observer = new ResizeObserver(() => {
      const nextHeight = document.body.scrollHeight;
      if (Math.abs(nextHeight - lastHeight) > 4) {
        lastHeight = nextHeight;
        scheduleCalculate();
      }
    });
    observer.observe(document.body);

    return () => {
      clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  const { pathD, pointProgresses } = useMemo(() => {
    if (points.length === 0) {
      return { pathD: '', pointProgresses: [] };
    }

    let pathStr = `M ${points[0].x} ${points[0].y}`;
    const segmentLengths = [];
    let totalLength = 0;

    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;

      let len = 0;
      if (Math.abs(dx) < 8) {
        pathStr += ` L ${p2.x} ${p2.y}`;
        len = Math.max(0, dy);
      } else {
        const maxOffset = Math.abs(dx);
        const verticalSegment = dy - maxOffset;

        if (verticalSegment > 0) {
          const vOffset1 = p1.y + verticalSegment / 2;
          const vOffset2 = vOffset1 + maxOffset;
          pathStr += ` L ${p1.x} ${vOffset1} L ${p2.x} ${vOffset2} L ${p2.x} ${p2.y}`;
          len = verticalSegment + maxOffset * Math.sqrt(2);
        } else {
          pathStr += ` L ${p2.x} ${p2.y}`;
          len = Math.sqrt(dx * dx + dy * dy);
        }
      }

      segmentLengths.push(len);
      totalLength += len;
    }

    const progresses = [0];
    let currentLength = 0;
    for (let i = 0; i < segmentLengths.length; i++) {
      currentLength += segmentLengths[i];
      progresses.push(totalLength > 0 ? currentLength / totalLength : 0);
    }

    return { pathD: pathStr, pointProgresses: progresses };
  }, [points]);

  return (
    <div className="circuit-trace-container" ref={containerRef} aria-hidden="true">
      <svg className="circuit-trace-svg" width="100%" height="100%">
        {points.length > 1 && pathD && (
          <>
            <path d={pathD} className="trace-line-bg" fill="none" />
            <motion.path
              d={pathD}
              className="trace-line-active"
              fill="none"
              style={{ pathLength: smoothProgress }}
            />
          </>
        )}

        {points.map((pt, idx) => (
          <NodeCircle
            key={pt.id}
            pt={pt}
            smoothProgress={smoothProgress}
            threshold={pointProgresses[idx] || 0}
          />
        ))}
      </svg>
    </div>
  );
}
